import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { reservedSlugs } from "@/config/navigation";
import { buildLocaleMetadata, DEFAULT_OG_IMAGE } from "@/lib/seo/metadata";
import { getPageBySlug } from "@/lib/payload";
import { CMS_PAGE_REVALIDATE, generateCmsSlugParams } from "@/lib/cms-page-config";
import { getPageHeroFallback } from "@/lib/visual-assets";
import { SiteShell } from "@/components/layout/site-shell";
import {
  PageBlocks,
  pageHasHeroBlock,
} from "@/components/content/page-blocks";
import { PageHeader } from "@/components/content/page-header";
import { PageFormExtras } from "@/components/forms/page-form-extras";
import { HealthTourismVisualSections } from "@/components/pages/health-tourism-visual-sections";
import { ContactVisualSections } from "@/components/pages/contact-visual-sections";

export const dynamicParams = true;
export const revalidate = CMS_PAGE_REVALIDATE;

export async function generateStaticParams() {
  return generateCmsSlugParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (reservedSlugs.has(slug)) return {};
  const page = await getPageBySlug(locale as Locale, slug);
  if (!page) return {};
  const title = page.seo?.metaTitle ?? page.title;
  const description = page.seo?.metaDescription ?? undefined;
  const image = getPageHeroFallback(slug) ?? DEFAULT_OG_IMAGE;
  return buildLocaleMetadata({
    locale,
    path: `/${slug}`,
    title,
    description,
    image,
  });
}

export default async function CmsPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (reservedSlugs.has(slug)) notFound();

  setRequestLocale(locale);
  const page = await getPageBySlug(locale as Locale, slug);
  if (!page) notFound();

  const hasHero = pageHasHeroBlock(page.layout);

  if (slug === "contact") {
    return (
      <SiteShell locale={locale as Locale}>
        <PageFormExtras slug={slug} locale={locale as Locale} />
        <PageBlocks layout={page.layout} slug={slug} omitBlockTypes={["hero", "richText", "ctaBand"]} />
        <ContactVisualSections locale={locale as Locale} />
      </SiteShell>
    );
  }

  return (
    <SiteShell locale={locale as Locale}>
      {!hasHero ? <PageHeader title={page.title} /> : null}
      <PageBlocks layout={page.layout} slug={slug} />
      {slug === "health-tourism" ? <HealthTourismVisualSections /> : null}
      <PageFormExtras slug={slug} locale={locale as Locale} />
    </SiteShell>
  );
}
