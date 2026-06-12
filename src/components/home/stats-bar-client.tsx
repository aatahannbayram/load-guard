"use client";

import { Reveal } from "@/components/ui/reveal";
import { CountUpStat } from "@/components/motion/count-up-stat";

export type StatItem = {
  value: string;
  label: string;
  hint: string;
  animate: boolean;
};

export function StatsBarClient({ items }: { items: StatItem[] }) {
  return (
    <section className="relative border-y border-cream-300/80 bg-cream-50/80">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 site-grain opacity-[0.025]"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-10 md:py-12 lg:py-14">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-6">
          {items.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.07}>
              <div className="text-center sm:text-left">
                <p className="font-display text-[clamp(2rem,1.5rem+1.5vw,2.75rem)] font-semibold tabular-nums leading-none tracking-tight text-primary-700">
                  {item.animate ? <CountUpStat value={item.value} /> : item.value}
                </p>
                <p className="mt-3 text-sm font-medium text-ink-800">{item.label}</p>
                <p className="mx-auto mt-1.5 max-w-[14rem] text-xs leading-relaxed text-ink-500 sm:mx-0">
                  {item.hint}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
