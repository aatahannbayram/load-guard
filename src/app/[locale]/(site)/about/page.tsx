import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getSettings } from "@/lib/payload";
import { getPageSeo } from "@/lib/content/seo";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/layout/page-hero";
import { TrustSection } from "@/components/home/trust-section";
import { Reveal } from "@/components/ui/reveal";
import { PillButtonLink } from "@/components/ui/pill-button-link";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seo = getPageSeo("about", locale as Locale);
  return buildLocaleMetadata({
    locale,
    path: "/about",
    title: seo?.metaTitle,
    description: seo?.metaDescription,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.about" });
  const settings = await getSettings(locale as Locale);

  const values = t.raw("values") as Array<{ title: string; body: string }>;

  return (
    <SiteShell locale={locale as Locale}>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-lift">
            <Image
              src="/assets/photos/deployment-road.jpg"
              alt={t("photoAlt")}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
            {t("missionEyebrow")}
          </p>
          <h2 className="mt-3 font-display text-h2 font-semibold tracking-tight text-ink-950">
            {t("missionTitle")}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-600">{t("missionBody")}</p>
        </Reveal>
      </div>

      <div className="border-t border-cream-300/80 bg-cream-100 py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              {t("valuesEyebrow")}
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-h2 font-semibold tracking-tight text-ink-950">
              {t("valuesTitle")}
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.05}>
                <div className="h-full rounded-[1.25rem] border border-cream-300 bg-cream-50 p-6 shadow-soft">
                  <h3 className="font-display text-lg font-semibold uppercase tracking-tight text-ink-950">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <TrustSection settings={settings} />

      <div className="border-t border-cream-300/80 py-16 lg:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 text-center sm:px-6">
          <h2 className="font-display text-h2 font-semibold tracking-tight text-ink-950">
            {t("ctaTitle")}
          </h2>
          <PillButtonLink href="/contact">{t("ctaButton")}</PillButtonLink>
        </div>
      </div>
    </SiteShell>
  );
}
