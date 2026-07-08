import { BadgeCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Setting } from "@/payload-types";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/home/section-intro";
import { PillButtonLink } from "@/components/ui/pill-button-link";

type TrustSectionProps = {
  settings: Setting | null;
};

export async function TrustSection({ settings }: TrustSectionProps) {
  const t = await getTranslations("home.trust");
  const capacity = settings?.exportInfo?.productionCapacity;
  const certifications = settings?.exportInfo?.certifications ?? [];

  return (
    <section className="border-t border-cream-300/80 bg-cream-100 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionIntro eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_1fr]">
          {capacity ? (
            <Reveal>
              <div className="h-full rounded-[1.25rem] border border-cream-300 bg-cream-50 p-6 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                  {t("capacityLabel")}
                </p>
                <p className="mt-2 font-display text-h2 font-semibold text-primary-800">
                  {capacity}
                </p>
              </div>
            </Reveal>
          ) : null}

          {certifications.length > 0 ? (
            <Reveal delay={0.05}>
              <div className="h-full rounded-[1.25rem] border border-cream-300 bg-cream-50 p-6 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                  {t("certificationsLabel")}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {certifications.map((cert) => (
                    <li
                      key={cert.id ?? cert.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-cream-300 bg-cream-100 px-3 py-1.5 text-xs font-medium text-ink-700"
                    >
                      <BadgeCheck className="size-3.5 text-primary-700" aria-hidden />
                      {cert.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ) : null}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-[1.25rem] bg-primary-800 px-7 py-8 shadow-lift sm:flex-row sm:items-center lg:px-10">
            <div>
              <p className="font-display text-h3 font-semibold text-white">{t("sampleTitle")}</p>
              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-white/75">
                {t("sampleSubtitle")}
              </p>
            </div>
            <PillButtonLink href="/contact" variant="light" magnetic={false}>
              {t("sampleCta")}
            </PillButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
