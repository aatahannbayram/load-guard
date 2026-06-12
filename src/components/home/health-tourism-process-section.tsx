"use client";

import Image from "next/image";
import { ChevronRight, ClipboardCheck, Dna, Stethoscope } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/reveal";
import { PillButtonLink } from "@/components/ui/pill-button-link";
import { CLINIC_BANNERS } from "@/lib/visual-assets";
import { cn } from "@/lib/utils";

const stepIcons = [Stethoscope, Dna, ClipboardCheck] as const;

export function HealthTourismProcessSection() {
  const t = useTranslations("home.healthTourismProcess");
  const steps = t.raw("steps") as Array<{ title: string; description: string }>;

  return (
    <section className="relative overflow-hidden border-y border-cream-300/70 bg-gradient-to-b from-cream-50 via-white to-cream-50/80 py-14 lg:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-accent-100/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 site-grain opacity-[0.02]"
      />

      <div className="relative mx-auto max-w-[90rem] px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">
            {t("eyebrow")}
          </p>
          <h2 className="mt-2 max-w-2xl text-h2 font-semibold tracking-tight text-ink-950">
            {t("title")}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-600 sm:text-base">
            {t("subtitle")}
          </p>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(240px,32%)] lg:gap-10">
          <div className="flex flex-col justify-center">
            <ol className="grid gap-4 md:grid-cols-3 md:gap-3">
              {steps.map((step, i) => {
                const Icon = stepIcons[i] ?? Stethoscope;
                return (
                  <li key={step.title} className="relative flex h-full flex-col">
                    <Reveal delay={i * 0.06}>
                      <article
                        className={cn(
                          "glass-panel flex h-full flex-col rounded-2xl p-5",
                          "transition-shadow duration-300 hover:shadow-card",
                        )}
                      >
                        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <p className="mt-3 text-xs font-semibold tabular-nums text-accent-600">
                          {String(i + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-2 text-base font-semibold leading-snug text-ink-950">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-600">
                          {step.description}
                        </p>
                      </article>
                    </Reveal>
                    {i < steps.length - 1 ? (
                      <span
                        aria-hidden
                        className="absolute -right-2 top-1/2 z-10 hidden size-7 -translate-y-1/2 items-center justify-center rounded-md border border-cream-300/80 bg-white text-accent-600 shadow-sm md:flex lg:-right-3.5"
                      >
                        <ChevronRight className="size-4" />
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ol>

            <Reveal delay={0.2}>
              <div className="mt-8">
                <PillButtonLink href="/health-tourism" variant="primary" magnetic={false}>
                  {t("cta")}
                </PillButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="relative min-h-[280px] lg:min-h-0">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-cream-300/80 bg-white shadow-lift lg:min-h-[420px]">
              <Image
                src={CLINIC_BANNERS.octDiagnostic}
                alt={t("imageAlt")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 360px"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/20 to-transparent"
              />
              <p className="absolute inset-x-0 bottom-0 border-t border-cream-200/80 bg-white/90 p-5 text-sm font-medium leading-snug text-ink-700 backdrop-blur-sm">
                {t("imageCaption")}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
