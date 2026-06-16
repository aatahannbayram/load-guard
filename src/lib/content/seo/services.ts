import { SERVICE_LOCALES_SQ } from "@/lib/content/service-locales-sq";
import { SERVICE_LOCALES_TR } from "@/lib/content/service-locales-tr";
import type { Locale } from "@/i18n/routing";
import { SERVICE_SEO_EN } from "./service-seo-en";
import {
  SERVICE_SEO_EXTRAS_SQ,
  SERVICE_SEO_EXTRAS_TR,
} from "./service-seo-extras";
import type { LocalizedSeoCatalog, SeoBundle } from "./types";

function buildServiceSeo(slug: string, locale: Locale): SeoBundle | null {
  if (locale === "en") {
    return SERVICE_SEO_EN[slug] ?? null;
  }

  const localeBundle =
    locale === "sq" ? SERVICE_LOCALES_SQ[slug] : SERVICE_LOCALES_TR[slug];
  const extras =
    locale === "sq"
      ? SERVICE_SEO_EXTRAS_SQ[slug]
      : SERVICE_SEO_EXTRAS_TR[slug];
  const en = SERVICE_SEO_EN[slug];

  if (!extras) return en ?? null;

  return {
    metaTitle: localeBundle?.metaTitle ?? en?.metaTitle ?? slug,
    metaDescription:
      localeBundle?.metaDescription ?? en?.metaDescription ?? "",
    focusKeyphrase: extras.focusKeyphrase,
    aeoSummary: extras.aeoSummary,
    faqItems: extras.faqItems,
  };
}

export const SERVICE_SEO: LocalizedSeoCatalog = Object.fromEntries(
  Object.keys(SERVICE_SEO_EN).map((slug) => {
    const entry: Partial<Record<Locale, SeoBundle>> = {};
    for (const locale of ["en", "sq", "tr"] as const) {
      const bundle = buildServiceSeo(slug, locale);
      if (bundle) entry[locale] = bundle;
    }
    return [slug, entry];
  }),
);

export function getServiceSeo(slug: string, locale: Locale): SeoBundle | null {
  return buildServiceSeo(slug, locale);
}
