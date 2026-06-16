export type PhoneCountry = {
  iso: string;
  name: string;
  dialCode: string;
};

/** Regional indicator flag emoji from ISO 3166-1 alpha-2 */
export function countryFlag(iso: string): string {
  return [...iso.toUpperCase()].map((char) =>
    String.fromCodePoint(127397 + char.charCodeAt(0)),
  ).join("");
}

/** Common dial codes for See Well patients — Albania first, then neighbours & health tourism markets */
export const PHONE_COUNTRIES: PhoneCountry[] = [
  { iso: "AL", name: "Albania", dialCode: "+355" },
  { iso: "TR", name: "Türkiye", dialCode: "+90" },
  { iso: "XK", name: "Kosovo", dialCode: "+383" },
  { iso: "MK", name: "North Macedonia", dialCode: "+389" },
  { iso: "GR", name: "Greece", dialCode: "+30" },
  { iso: "IT", name: "Italy", dialCode: "+39" },
  { iso: "DE", name: "Germany", dialCode: "+49" },
  { iso: "GB", name: "United Kingdom", dialCode: "+44" },
  { iso: "US", name: "United States", dialCode: "+1" },
  { iso: "CA", name: "Canada", dialCode: "+1" },
  { iso: "FR", name: "France", dialCode: "+33" },
  { iso: "NL", name: "Netherlands", dialCode: "+31" },
  { iso: "BE", name: "Belgium", dialCode: "+32" },
  { iso: "CH", name: "Switzerland", dialCode: "+41" },
  { iso: "AT", name: "Austria", dialCode: "+43" },
  { iso: "SE", name: "Sweden", dialCode: "+46" },
  { iso: "NO", name: "Norway", dialCode: "+47" },
  { iso: "DK", name: "Denmark", dialCode: "+45" },
  { iso: "ES", name: "Spain", dialCode: "+34" },
  { iso: "PT", name: "Portugal", dialCode: "+351" },
  { iso: "PL", name: "Poland", dialCode: "+48" },
  { iso: "RO", name: "Romania", dialCode: "+40" },
  { iso: "BG", name: "Bulgaria", dialCode: "+359" },
  { iso: "RS", name: "Serbia", dialCode: "+381" },
  { iso: "ME", name: "Montenegro", dialCode: "+382" },
  { iso: "BA", name: "Bosnia and Herzegovina", dialCode: "+387" },
  { iso: "HR", name: "Croatia", dialCode: "+385" },
  { iso: "SI", name: "Slovenia", dialCode: "+386" },
  { iso: "HU", name: "Hungary", dialCode: "+36" },
  { iso: "CZ", name: "Czechia", dialCode: "+420" },
  { iso: "RU", name: "Russia", dialCode: "+7" },
  { iso: "UA", name: "Ukraine", dialCode: "+380" },
  { iso: "AE", name: "United Arab Emirates", dialCode: "+971" },
  { iso: "SA", name: "Saudi Arabia", dialCode: "+966" },
  { iso: "IL", name: "Israel", dialCode: "+972" },
];

const byIso = new Map(PHONE_COUNTRIES.map((country) => [country.iso, country]));
const byDialCode = [...PHONE_COUNTRIES].sort(
  (a, b) => b.dialCode.length - a.dialCode.length,
);

export function getPhoneCountry(iso: string): PhoneCountry {
  return byIso.get(iso) ?? PHONE_COUNTRIES[0];
}

export function defaultPhoneCountryIso(locale: string): string {
  if (locale === "tr") return "TR";
  return "AL";
}

export function parsePhoneNumber(
  full: string,
  fallbackIso = "AL",
): { iso: string; dialCode: string; local: string } {
  const trimmed = full.trim();
  const fallback = getPhoneCountry(fallbackIso);

  if (!trimmed) {
    return { iso: fallback.iso, dialCode: fallback.dialCode, local: "" };
  }

  const normalized = trimmed.startsWith("+") ? trimmed : `+${trimmed.replace(/\D/g, "")}`;

  for (const country of byDialCode) {
    if (normalized.startsWith(country.dialCode)) {
      const local = normalized.slice(country.dialCode.length).trim();
      return { iso: country.iso, dialCode: country.dialCode, local };
    }
  }

  return { iso: fallback.iso, dialCode: fallback.dialCode, local: trimmed.replace(/^\+/, "") };
}

export function formatPhoneNumber(dialCode: string, local: string): string {
  const digits = local.replace(/\D/g, "");
  if (!digits) return "";
  return `${dialCode} ${local.trim()}`.trim();
}

export function phoneDigitCount(value: string): number {
  return value.replace(/\D/g, "").length;
}
