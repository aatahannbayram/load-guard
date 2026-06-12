import { cookies, headers } from "next/headers";
import { routing, type Locale } from "@/i18n/routing";
import {
  detectLocaleFromAcceptLanguage,
  detectLocaleFromGeoHeaders,
  isValidLocale,
} from "@/lib/i18n/detect-locale";

export const PANEL_LOCALE_COOKIE = "NEXT_LOCALE";

export async function resolvePanelLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get(PANEL_LOCALE_COOKIE)?.value;
  if (isValidLocale(cookieLocale)) return cookieLocale;

  const headerStore = await headers();
  const acceptLanguage = detectLocaleFromAcceptLanguage(headerStore.get("accept-language"));
  if (acceptLanguage) return acceptLanguage;

  return detectLocaleFromGeoHeaders(headerStore);
}

export async function getPanelMessages(locale: Locale) {
  return (await import(`../../../messages/${locale}.json`)).default;
}
