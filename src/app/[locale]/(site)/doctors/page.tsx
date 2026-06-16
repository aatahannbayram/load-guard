import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import { getListPageSeo } from "@/lib/content/seo";
import { getDoctors } from "@/lib/payload";
import { SiteShell } from "@/components/layout/site-shell";
import { VisualPageHero } from "@/components/layout/visual-page-hero";
import { Reveal } from "@/components/ui/reveal";
import { DoctorCard } from "@/components/home/doctor-card";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const seo = getListPageSeo("doctors", locale as Locale);
  return buildLocaleMetadata({
    locale,
    path: "/doctors",
    title: seo.metaTitle,
    description: seo.metaDescription,
  });
}

export default async function DoctorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.doctors");
  const tHome = await getTranslations("home.doctors");

  const { docs: doctors } = await getDoctors(locale as Locale);
  if (!doctors.length) notFound();

  return (
    <SiteShell locale={locale as Locale}>
      <VisualPageHero
        imageSrc="/assets/clinic-team.jpg"
        imageAlt="See Well specialist medical team in Tirana"
        eyebrow={tHome("eyebrow")}
        title={
          <>
            {t("title")}{" "}
            <em className="text-accent-300 italic">{tHome("titleAccent")}</em>
          </>
        }
        subtitle={t("subtitle")}
        priority
      />

      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor, i) => (
            <Reveal key={doctor.id} delay={i * 0.05}>
              <DoctorCard
                doctor={doctor}
                viewProfileLabel={tHome("viewProfile")}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
