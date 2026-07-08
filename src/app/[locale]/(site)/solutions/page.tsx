import type { Metadata } from "next";
import Image from "next/image";
import { Plane, Ship, TrainFront, Truck } from "lucide-react";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getPageSeo } from "@/lib/content/seo";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { PillButtonLink } from "@/components/ui/pill-button-link";

const MODES = [
  { key: "road", icon: Truck },
  { key: "sea", icon: Ship },
  { key: "rail", icon: TrainFront },
  { key: "air", icon: Plane },
] as const;

const GALLERY = [
  { src: "/assets/photos/deployment-road.jpg", captionKey: "galleryDeployment" },
  { src: "/assets/photos/void-fill-detail.jpg", captionKey: "galleryVoidFill" },
  { src: "/assets/photos/products-lineup.jpg", captionKey: "galleryLineup" },
  { src: "/assets/photos/products-closeup.jpg", captionKey: "galleryCloseup" },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seo = getPageSeo("solutions", locale as Locale);
  return buildLocaleMetadata({
    locale,
    path: "/solutions",
    title: seo?.metaTitle,
    description: seo?.metaDescription,
  });
}

export default async function SolutionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.solutions" });

  return (
    <SiteShell locale={locale as Locale}>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="space-y-4">
          {MODES.map(({ key, icon: Icon }, i) => (
            <Reveal key={key} delay={i * 0.05}>
              <div className="flex flex-col gap-6 rounded-[1.5rem] border border-cream-300 bg-cream-50 p-6 shadow-soft sm:flex-row sm:items-start sm:p-8">
                <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary-800 text-accent-500">
                  <Icon className="size-7" aria-hidden />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold uppercase tracking-tight text-ink-950">
                    {t(`${key}.title`)}
                  </h2>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-500">
                        {t("riskLabel")}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                        {t(`${key}.risk`)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-accent-700">
                        {t("solutionLabel")}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                        {t(`${key}.solution`)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="border-t border-cream-300/80 bg-cream-100 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700">
              {t("galleryEyebrow")}
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-h2 font-semibold tracking-tight text-ink-950">
              {t("galleryTitle")}
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {GALLERY.map((item, i) => (
              <Reveal key={item.src} delay={i * 0.05}>
                <figure className="overflow-hidden rounded-[1.25rem] border border-cream-300 bg-cream-50 shadow-soft">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={item.src}
                      alt={t(item.captionKey)}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-sm text-ink-600">
                    {t(item.captionKey)}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 lg:py-20">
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
