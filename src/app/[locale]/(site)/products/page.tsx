import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getPublishedProducts, getSettings } from "@/lib/payload";
import { getPageSeo } from "@/lib/content/seo";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/layout/page-hero";
import { ProductsGrid } from "@/components/products/products-grid";
import { Reveal } from "@/components/ui/reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seo = getPageSeo("products", locale as Locale);
  return buildLocaleMetadata({
    locale,
    path: "/products",
    title: seo?.metaTitle,
    description: seo?.metaDescription,
  });
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.products" });
  const [{ docs: products }, settings] = await Promise.all([
    getPublishedProducts(locale as Locale),
    getSettings(locale as Locale),
  ]);
  const catalog = settings?.exportInfo?.catalog;
  const catalogUrl = typeof catalog === "object" && catalog ? catalog.url : null;

  return (
    <SiteShell locale={locale as Locale}>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        {catalogUrl ? (
          <Reveal>
            <a
              href={catalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-accent-700 hover:text-accent-800"
            >
              {t("catalogLink")} →
            </a>
          </Reveal>
        ) : null}
        <ProductsGrid products={products} />
      </div>
    </SiteShell>
  );
}
