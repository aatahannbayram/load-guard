import type { Locale } from "@/i18n/routing";

export function localeToBcp47(locale: string): string {
  if (locale === "tr") return "tr-TR";
  if (locale === "sq") return "sq-AL";
  return "en-US";
}

/** Locale-aware uppercase, avoids Turkish İ/i bugs from CSS text-transform. */
export function formatEyebrow(text: string, locale: string | Locale): string {
  return text.toLocaleUpperCase(localeToBcp47(locale));
}
