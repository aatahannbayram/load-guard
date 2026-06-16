import { cookies, headers } from "next/headers";
import type { AbstractIntlMessages } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";
import {
  detectLocaleFromAcceptLanguage,
  detectLocaleFromGeoHeaders,
  isValidLocale,
} from "@/lib/i18n/detect-locale";
import en from "../../../messages/en.json";
import sq from "../../../messages/sq.json";
import tr from "../../../messages/tr.json";

export const PANEL_LOCALE_COOKIE = "NEXT_LOCALE";

const PANEL_MESSAGES = { en, sq, tr } as const;

export async function resolvePanelLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get(PANEL_LOCALE_COOKIE)?.value;
  if (isValidLocale(cookieLocale)) return cookieLocale;

  const headerStore = await headers();
  const acceptLanguage = detectLocaleFromAcceptLanguage(headerStore.get("accept-language"));
  if (acceptLanguage) return acceptLanguage;

  return detectLocaleFromGeoHeaders(headerStore);
}

export async function getPanelMessages(locale: Locale): Promise<AbstractIntlMessages> {
  return (PANEL_MESSAGES[locale] ?? PANEL_MESSAGES[routing.defaultLocale]) as unknown as AbstractIntlMessages;
}

export async function getPanelIntl() {
  const locale = await resolvePanelLocale();
  const messages = await getPanelMessages(locale);
  return { locale, messages };
}
