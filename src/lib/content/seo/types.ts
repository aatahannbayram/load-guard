import type { Locale } from "@/i18n/routing";

export type SeoFaqItem = {
  question: string;
  answer: string;
};

export type SeoBundle = {
  metaTitle: string;
  metaDescription: string;
  focusKeyphrase: string;
  aeoSummary: string;
  faqItems: SeoFaqItem[];
};

export type LocalizedSeoCatalog = Record<string, Partial<Record<Locale, SeoBundle>>>;

export function pickSeo(
  catalog: LocalizedSeoCatalog,
  slug: string,
  locale: Locale,
): SeoBundle | null {
  return catalog[slug]?.[locale] ?? catalog[slug]?.en ?? null;
}

export function mergeSeoGroup<T extends object>(
  doc: T,
  bundle: SeoBundle | null,
): T {
  if (!bundle) return doc;
  return {
    ...doc,
    seo: {
      ...(doc as { seo?: Record<string, unknown> }).seo,
      metaTitle: bundle.metaTitle,
      metaDescription: bundle.metaDescription,
      focusKeyphrase: bundle.focusKeyphrase,
      aeoSummary: bundle.aeoSummary,
      faqItems: bundle.faqItems,
    },
  };
}
