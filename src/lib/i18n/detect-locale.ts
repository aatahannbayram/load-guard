import { routing, type Locale } from "@/i18n/routing";

export function isValidLocale(value: string | undefined): value is Locale {
  return Boolean(value && routing.locales.includes(value as Locale));
}

export function detectLocaleFromCountry(country: string | null | undefined): Locale {
  if (country === "TR") return "tr";
  if (country === "AL") return "sq";
  return routing.defaultLocale;
}

export function detectLocaleFromGeoHeaders(
  headers: Headers | { get(name: string): string | null },
): Locale {
  const country =
    headers.get("x-vercel-ip-country") ??
    headers.get("cf-ipcountry") ??
    headers.get("x-country-code");

  return detectLocaleFromCountry(country);
}

export function detectLocaleFromAcceptLanguage(
  acceptLanguage: string | null | undefined,
): Locale | undefined {
  if (!acceptLanguage) return undefined;

  for (const part of acceptLanguage.split(",")) {
    const tag = part.split(";")[0]?.trim().toLowerCase();
    if (!tag) continue;
    if (tag.startsWith("tr")) return "tr";
    if (tag.startsWith("sq") || tag.startsWith("al")) return "sq";
    if (tag.startsWith("en")) return "en";
  }

  return undefined;
}
