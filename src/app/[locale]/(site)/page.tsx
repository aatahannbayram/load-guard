import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getHomepageData } from "@/lib/site";
import { FaqPageJsonLd, MedicalBusinessJsonLd } from "@/components/seo/json-ld";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import { getListPageSeo } from "@/lib/content/seo";
import { absoluteUrl } from "@/lib/seo/site-url";
import { SiteShell } from "@/components/layout/site-shell";
import { HeroSection } from "@/components/home/hero-section";
import { ClinicVideoScrollSection } from "@/components/home/clinic-video-scroll-section";
import { StatsBar } from "@/components/home/stats-bar";
import { ServicesBento } from "@/components/home/services-bento";
import { CareProcessSection } from "@/components/home/care-process-section";
import { ClinicStoryParallax } from "@/components/home/clinic-story-parallax";
import { DoctorsSection } from "@/components/home/doctors-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { FaqSection } from "@/components/home/faq-section";
import { HealthTourismProcessSection } from "@/components/home/health-tourism-process-section";
import { HealthTourismCta } from "@/components/home/health-tourism-cta";
import { LocationSection } from "@/components/home/location-section";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seo = getListPageSeo("home", locale as Locale);
  return buildLocaleMetadata({
    locale,
    path: "/",
    title: seo.metaTitle,
    description: seo.metaDescription,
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
  const tFooter = await getTranslations({ locale, namespace: "footer" });
  const tHome = await getTranslations({ locale, namespace: "home" });
  const faqItems = tFaq.raw("items") as Array<{ question: string; answer: string }>;

  return (
    <SiteShell locale={locale as Locale}>
      <MedicalBusinessJsonLd
        url={absoluteUrl(locale, "/")}
        telephone={tFooter("phone").replace(/\s/g, "")}
        description={tHome("metaDescription")}
      />
      {faqItems.length > 0 ? <FaqPageJsonLd items={faqItems} /> : null}
      <HeroSection leadDoctor={data.leadDoctor} />
      <ClinicVideoScrollSection />
      <StatsBar doctorCount={data.doctorCount} />
      <ServicesBento services={data.services} />
      <CareProcessSection />
      <ClinicStoryParallax />
      <DoctorsSection doctors={data.doctors} />
      <TestimonialsSection />
      <HealthTourismProcessSection />
      <FaqSection />
      <HealthTourismCta />
      <LocationSection settings={data.settings} />
    </SiteShell>
  );
}
