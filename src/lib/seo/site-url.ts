/** Canonical site URL for SEO, sitemap, and JSON-LD */
export function getSiteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  return url ?? "https://seewell.al";
}

export function localePath(locale: string, path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") return normalized === "/" ? "/" : normalized;
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function absoluteUrl(locale: string, path: string) {
  return `${getSiteUrl()}${localePath(locale, path)}`;
}
