"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { CLINIC_VIDEO } from "@/lib/visual-assets";
import { cn } from "@/lib/utils";

type ClinicVideoFeatureProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  playLabel: string;
  posterAlt: string;
  className?: string;
};

export function ClinicVideoFeature({
  eyebrow,
  title,
  subtitle,
  playLabel,
  posterAlt,
  className,
}: ClinicVideoFeatureProps) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);

  const youtubeSrc = `https://www.youtube-nocookie.com/embed/${CLINIC_VIDEO.youtubeId}?autoplay=1&rel=0&modestbranding=1`;

  return (
    <section className={cn("border-y border-cream-300/80 bg-cream-50/50 py-16 lg:py-24", className)}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary-700">
            {eyebrow}
          </p>
          <h2 className="mt-3 max-w-lg font-display type-h2 font-medium text-ink-950">{title}</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-600 sm:text-base">
            {subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative overflow-hidden rounded-[1.35rem] border border-cream-300/80 shadow-lift">
            <div className="relative aspect-video w-full bg-primary-900">
              {active ? (
                <iframe
                  title={posterAlt}
                  src={youtubeSrc}
                  className="absolute inset-0 size-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <>
                  <Image
                    src={CLINIC_VIDEO.poster}
                    alt={posterAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-primary-950/75 via-primary-950/20 to-primary-900/10"
                  />
                  <motion.button
                    type="button"
                    onClick={() => setActive(true)}
                    whileHover={reduced ? undefined : { scale: 1.04 }}
                    whileTap={reduced ? undefined : { scale: 0.98 }}
                    className="absolute inset-0 flex cursor-pointer items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-50/50 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-900"
                    aria-label={playLabel}
                  >
                    <span className="inline-flex items-center gap-3 rounded-full border border-cream-50/30 bg-primary-950/55 px-5 py-3 text-sm font-medium text-cream-50 backdrop-blur-md transition-colors hover:bg-primary-950/70">
                      <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent-400 text-primary-950 shadow-soft">
                        <Play className="ml-0.5 size-4 fill-current" aria-hidden />
                      </span>
                      {playLabel}
                    </span>
                  </motion.button>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
