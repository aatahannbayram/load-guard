import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getHomepageData } from "@/lib/site";
import { FaqPageJsonLd, OrganizationJsonLd } from "@/components/seo/json-ld";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import { getPageSeo } from "@/lib/content/seo";
import { absoluteUrl } from "@/lib/seo/site-url";
import { SiteShell } from "@/components/layout/site-shell";
import { VideoHero } from "@/components/home/video-hero";
import { SolutionsByModeSection } from "@/components/home/solutions-by-mode-section";
import { TrustSection } from "@/components/home/trust-section";
import { ExportInfoSection } from "@/components/home/export-info-section";
import { FaqSection } from "@/components/home/faq-section";
import { LocationSection } from "@/components/home/location-section";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seo = getPageSeo("home", locale as Locale);
  return buildLocaleMetadata({
    locale,
    path: "/",
    title: seo?.metaTitle,
    description: seo?.metaDescription,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const data = await getHomepageData(locale as Locale);
  const tFaq = await getTranslations({ locale, namespace: "home.faq" });
  const tHome = await getTranslations({ locale, namespace: "home" });
  const faqItems = tFaq.raw("items") as Array<{ question: string; answer: string }>;
  const catalog = data.settings?.exportInfo?.catalog;
  const catalogUrl = typeof catalog === "object" && catalog ? catalog.url : null;

  return (
    <SiteShell locale={locale as Locale}>
      <OrganizationJsonLd
        url={absoluteUrl(locale, "/")}
        telephone={data.settings?.contact?.phone ?? undefined}
        email={data.settings?.contact?.email ?? undefined}
        description={tHome("metaDescription")}
      />
      {faqItems.length > 0 ? <FaqPageJsonLd items={faqItems} /> : null}
      <VideoHero catalogUrl={catalogUrl} />
      <SolutionsByModeSection />
      <TrustSection settings={data.settings} />
      <ExportInfoSection settings={data.settings} />
      <FaqSection />
      <LocationSection settings={data.settings} />
    </SiteShell>
  );
}
