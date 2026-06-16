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
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-800">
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
          <ol className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:items-stretch lg:gap-5 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
            {steps.map((step, i) => {
              const Icon = stepIcons[i] ?? MessageCircle;
              const isLast = i === steps.length - 1;
              return (
                <li
                  key={step.title}
                  className={cn(
                    "relative flex h-full flex-col",
                    "w-[min(100%,17rem)] shrink-0 snap-start lg:w-auto",
                  )}
                >
                  <Reveal delay={i * 0.05} className="h-full">
                    <div
                      className={cn(
                        "glass-panel relative z-[1] flex h-full flex-col rounded-2xl bg-white p-5",
                        "transition-shadow duration-300 hover:shadow-card",
                      )}
                    >
                      {!isLast ? (
                        <span
                          aria-hidden
                          className="pointer-events-none absolute right-0 top-[calc(1.25rem+1.125rem)] z-20 hidden h-0.5 w-5 translate-x-full -translate-y-1/2 bg-accent-300/75 lg:block"
                        />
                      ) : null}
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-800">
                          <Icon className="size-4" aria-hidden />
                        </span>
                        <span className="text-xs font-semibold tabular-nums text-accent-800">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-ink-950">{step.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">
                        {step.description}
                      </p>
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
