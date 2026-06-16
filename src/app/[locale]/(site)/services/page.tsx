import { setRequestLocale, getTranslations, getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import { getListPageSeo } from "@/lib/content/seo";
import { getPublishedServices } from "@/lib/payload";
import { SiteShell } from "@/components/layout/site-shell";
import { VisualPageHero } from "@/components/layout/visual-page-hero";
import { ServicesVisualGrid } from "@/components/services/services-visual-grid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const seo = getListPageSeo("services", locale as Locale);
  return buildLocaleMetadata({
    locale,
    path: "/services",
    title: seo.metaTitle,
    description: seo.metaDescription,
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.services");
  const tHome = await getTranslations("home.services");
  const tCommon = await getTranslations("common");
  const loc = await getLocale();

  const { docs: services } = await getPublishedServices(locale as Locale);
  if (!services.length) notFound();

  const categoryLabel = (cat: (typeof services)[0]["category"]) =>
    tHome(`categories.${cat}`);

  return (
    <SiteShell locale={locale as Locale}>
      <VisualPageHero
        imageSrc="/assets/clinic-exam.jpg"
        imageAlt="Advanced eye examination at See Well Eye Clinic, Tirana"
        eyebrow={tHome("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        priority
      />

      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <ServicesVisualGrid
          services={services}
          categoryLabel={categoryLabel}
          learnMoreLabel={tCommon("learnMore")}
          locale={loc}
        />

        <div className="mt-14 text-center">
          <Link
            href="/contact"
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-primary-800 transition-colors duration-200 hover:text-accent-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
          >
            {tCommon("bookAppointment")}
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
