import type { Locale } from "@/i18n/routing";
import { BLOG_SEO, BLOG_TITLES } from "./blog";
import { DEPARTMENT_SEO, DEPARTMENT_TITLES } from "./departments";
import { DOCTOR_SEO } from "./doctors";
import { LIST_PAGE_SEO } from "./list-pages";
import { PAGE_SEO, PAGE_TITLES } from "./pages";
import { getServiceSeo, SERVICE_SEO } from "./services";
import type { LocalizedSeoCatalog, SeoBundle } from "./types";

export { LIST_PAGE_SEO, PAGE_SEO, DEPARTMENT_SEO, DOCTOR_SEO, BLOG_SEO, SERVICE_SEO, getServiceSeo };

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

export function getDepartmentSeo(slug: string, locale: Locale) {
  return pickCatalogSeo(DEPARTMENT_SEO, slug, locale);
}

export function getDoctorSeo(slug: string, locale: Locale) {
  return pickCatalogSeo(DOCTOR_SEO, slug, locale);
}

export function getBlogSeo(slug: string, locale: Locale) {
  return pickCatalogSeo(BLOG_SEO, slug, locale);
}

export function getListPageSeo(
  key: keyof typeof LIST_PAGE_SEO,
  locale: Locale,
): SeoBundle {
  return LIST_PAGE_SEO[key][locale];
}
