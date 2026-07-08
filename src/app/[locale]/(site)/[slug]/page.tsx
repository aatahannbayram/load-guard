import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { reservedSlugs } from "@/config/navigation";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import { getPageBySlug } from "@/lib/payload";
import { generateCmsSlugParams } from "@/lib/cms-page-config";
import { SiteShell } from "@/components/layout/site-shell";
import {
  PageBlocks,
  pageHasHeroBlock,
} from "@/components/content/page-blocks";
import { PageHeader } from "@/components/content/page-header";

export const dynamicParams = true;
export const revalidate = 3600;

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
  return buildLocaleMetadata({
    locale,
    path: `/${slug}`,
    title,
    description,
    titleMode: "template",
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

  return (
    <SiteShell locale={locale as Locale}>
      {!hasHero ? <PageHeader title={page.title} /> : null}
      <PageBlocks layout={page.layout} slug={slug} />
    </SiteShell>
  );
}
