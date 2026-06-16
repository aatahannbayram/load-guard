"use client";

import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const t = useTranslations("home.faq");
  const items = t.raw("items") as Array<{ question: string; answer: string }>;

  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-800">
            {t("eyebrow")}
          </p>
          <h2 className="mt-2 text-h2 font-semibold tracking-tight text-ink-950">{t("title")}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-600">{t("subtitle")}</p>
        </Reveal>

        <div className="mt-8 space-y-3">
          {items.map((item, i) => (
            <Reveal key={item.question} delay={i * 0.04}>
              <details className="group glass-panel overflow-hidden rounded-2xl">
                <summary
                  className={cn(
                    "flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left",
                    "text-sm font-semibold text-ink-950 marker:content-none",
                    "[&::-webkit-details-marker]:hidden",
                  )}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className="size-4 shrink-0 text-ink-400 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="border-t border-cream-300/80 px-5 pb-4 pt-3 text-sm leading-relaxed text-ink-600">
                  {item.answer}
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
