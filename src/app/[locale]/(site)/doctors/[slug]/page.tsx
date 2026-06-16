import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { buildLocaleMetadata, DEFAULT_OG_IMAGE } from "@/lib/seo/metadata";
import {
  getDoctorBySlug,
  getPayloadClient,
  getRelatedDoctors,
} from "@/lib/payload";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DetailHero } from "@/components/layout/detail-hero";
import { StickyAppointmentCta } from "@/components/content/sticky-appointment-cta";
import { MobileAppointmentCta } from "@/components/content/mobile-appointment-cta";
import { RelatedContent } from "@/components/content/related-content";
import { lexicalToParagraphs } from "@/lib/richtext";
import { getMediaUrl } from "@/lib/media";
import { getDoctorPortrait, getClinicImageByIndex } from "@/lib/visual-assets";
import { DoctorProfileGallery } from "@/components/doctors/doctor-profile-gallery";
import { routing } from "@/i18n/routing";
import type { TeamSchedule } from "@/payload-types";

export async function generateStaticParams() {
  const payload = await getPayloadClient();
  const doctors = await payload.find({
    collection: "doctors",
    limit: 50,
    depth: 0,
  });

  return routing.locales.flatMap((locale) =>
    doctors.docs.map((doctor) => ({
      locale,
      slug: doctor.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const doctor = await getDoctorBySlug(locale as Locale, slug);
  if (!doctor) return {};
  const title = doctor.seo?.metaTitle ?? `${doctor.name} | See Well`;
  const description = doctor.specialty ?? doctor.title ?? undefined;
  const image =
    getMediaUrl(doctor.photo, "card") ??
    getDoctorPortrait(doctor.slug) ??
    DEFAULT_OG_IMAGE;
  return buildLocaleMetadata({
    locale,
    path: `/doctors/${slug}`,
    title,
    description,
    image,
  });
}

const dayLabels: Record<string, string> = {
  monday: "Mon",
  tuesday: "Tue",
  wednesday: "Wed",
  thursday: "Thu",
  friday: "Fri",
  saturday: "Sat",
  sunday: "Sun",
};

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.doctors");
  const tNav = await getTranslations("nav");

  const doctor = await getDoctorBySlug(locale as Locale, slug);
  if (!doctor) notFound();

  const related = await getRelatedDoctors(locale as Locale, doctor.id);
  const photoUrl = getMediaUrl(doctor.photo, "hero") ?? getDoctorPortrait(doctor.slug);
  const paragraphs = lexicalToParagraphs(doctor.bio);
  const schedule =
    typeof doctor.schedule === "object" ? (doctor.schedule as TeamSchedule) : null;

  return (
    <SiteShell locale={locale as Locale}>
      <DetailHero
        imageSrc={photoUrl ?? "/assets/clinic-team.jpg"}
        imageAlt={`${doctor.name} | See Well Eye Clinic`}
        eyebrow={doctor.title}
        title={doctor.name}
        subtitle={doctor.specialty ?? undefined}
        priority
      />

      <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <Breadcrumbs
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("doctors"), href: "/doctors" },
            { label: doctor.name },
          ]}
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          <article className="min-w-0">
            <DoctorProfileGallery
              images={[
                { src: photoUrl ?? getClinicImageByIndex(0), alt: doctor.name },
                { src: getClinicImageByIndex(1), alt: "See Well clinic interior" },
                { src: getClinicImageByIndex(2), alt: "See Well examination room" },
              ]}
            />
            <div className="space-y-4 text-ink-700">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {schedule?.entries?.length ? (
              <div className="mt-10 rounded-[1.25rem] border border-cream-300/90 bg-cream-50/95 p-6 shadow-soft">
                <h2 className="font-display text-h3 font-medium text-ink-950">
                  {t("schedule")}
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-ink-700">
                  {schedule.entries.map((entry) => (
                    <li
                      key={`${entry.day}-${entry.from}`}
                      className="flex justify-between gap-4 border-b border-cream-300 py-2 last:border-0"
                    >
                      <span className="font-medium capitalize">
                        {dayLabels[entry.day] ?? entry.day}
                      </span>
                      <span>
                        {entry.from} – {entry.to}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <MobileAppointmentCta />

            <RelatedContent
              items={related.map((item) => ({
                href: `/doctors/${item.slug}`,
                title: item.name,
                excerpt: item.specialty ?? item.title,
              }))}
              titleKey="relatedDoctors"
            />
          </article>

          <StickyAppointmentCta />
        </div>
      </div>
    </SiteShell>
  );
}
