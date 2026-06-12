"use client";

import { CalendarCheck, MessageCircle, Plane, Stethoscope } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const stepIcons = [MessageCircle, CalendarCheck, Stethoscope, Plane] as const;

export function CareProcessSection() {
  const t = useTranslations("home.process");
  const steps = t.raw("steps") as Array<{ title: string; description: string }>;

  return (
    <section className="border-y border-cream-300/70 bg-cream-50/80 py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">
            {t("eyebrow")}
          </p>
          <h2 className="mt-2 max-w-xl text-h2 font-semibold tracking-tight text-ink-950">
            {t("title")}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-600 sm:text-base">
            {t("subtitle")}
          </p>
        </Reveal>

        <div className="relative mt-10">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-cream-300 to-transparent lg:block"
          />
          <ol className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
            {steps.map((step, i) => {
              const Icon = stepIcons[i] ?? MessageCircle;
              return (
                <li
                  key={step.title}
                  className={cn(
                    "w-[min(100%,17rem)] shrink-0 snap-start lg:w-auto",
                  )}
                >
                  <Reveal delay={i * 0.05}>
                    <div
                      className={cn(
                        "glass-panel relative rounded-2xl p-5",
                        "transition-shadow duration-300 hover:shadow-card",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-flex size-9 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                          <Icon className="size-4" aria-hidden />
                        </span>
                        <span className="text-xs font-semibold tabular-nums text-accent-600">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-ink-950">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
