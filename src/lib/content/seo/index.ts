import type { Locale } from "@/i18n/routing";
import { PAGE_SEO, PAGE_TITLES } from "./pages";
import type { LocalizedSeoCatalog, SeoBundle } from "./types";

export { PAGE_SEO, PAGE_TITLES };

export function pickCatalogSeo(
  catalog: LocalizedSeoCatalog,
  slug: string,
  locale: Locale,
): SeoBundle | null {
  return catalog[slug]?.[locale] ?? catalog[slug]?.en ?? null;
}

export function getPageSeo(slug: string, locale: Locale) {
  return pickCatalogSeo(PAGE_SEO, slug, locale);
}

/** Blog posts carry their own `seo` field in the CMS; no hardcoded catalog needed. */
export function getBlogSeo(): null {
  return null;
}
