"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export type VideoScrollHeroProps = {
  posterSrc: string;
  posterAlt: string;
  youtubeId: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  playLabel?: string;
  enableAnimations?: boolean;
  className?: string;
  startScale?: number;
  /** Extra scroll distance beyond one viewport for the scale animation */
  scrollExtra?: string;
  /** Hold start scale until this fraction (0–1) of the scroll track */
  growDelay?: number;
};

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

export function VideoScrollHero({
  posterSrc,
  posterAlt,
  youtubeId,
  eyebrow,
  title,
  subtitle,
  playLabel = "Play video",
  enableAnimations = true,
  className = "",
  startScale = 0.82,
  scrollExtra = "min(68svh, 600px)",
  growDelay = 0.55,
}: VideoScrollHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);

  const shouldAnimate = enableAnimations && !shouldReduceMotion;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, (progress) => {
    const clamped = Math.min(Math.max(progress, 0), 1);
    if (clamped <= growDelay) return startScale;

    const growProgress = (clamped - growDelay) / (1 - growDelay);
    return startScale + easeOutCubic(growProgress) * (1 - startScale);
  });

  const youtubeSrc = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`;

  return (
    <div className={cn("relative bg-cream-50", className)}>
      <div
        ref={containerRef}
        className="relative"
        style={
          shouldAnimate
            ? { height: `calc(100svh + ${scrollExtra})` }
            : undefined
        }
      >
        <div
          className={cn(
            "flex w-full items-center justify-center px-4 sm:px-6",
            shouldAnimate ? "sticky top-0 z-10 h-svh" : "py-10 sm:py-12",
          )}
        >
          <motion.div
            className="relative flex w-full max-w-7xl items-center justify-center will-change-transform"
            style={{
              scale: shouldAnimate ? scale : 1,
              transformOrigin: "center center",
            }}
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-cream-300/80 bg-primary-950 shadow-lift sm:rounded-3xl">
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
                    src={posterSrc}
                    alt={posterAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 1280px"
                    loading="lazy"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-primary-950/55 via-transparent to-transparent"
                  />
                  {(eyebrow || title) && (
                    <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8">
                      <div className="glass-panel-dark inline-block max-w-lg rounded-xl px-4 py-3 sm:px-5 sm:py-4">
                        {eyebrow ? (
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-300">
                            {eyebrow}
                          </p>
                        ) : null}
                        {title ? (
                          <p className="mt-1 text-base font-semibold text-white sm:text-lg">{title}</p>
                        ) : null}
                        {subtitle ? (
                          <p className="mt-1 text-xs text-white/80 sm:text-sm">{subtitle}</p>
                        ) : null}
                      </div>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setActive(true)}
                    className="absolute inset-0 flex cursor-pointer items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60"
                    aria-label={playLabel}
                  >
                    <motion.span
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
                      className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md"
                    >
                      <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent-600 text-white shadow-glow-brand">
                        <Play className="ml-0.5 size-5 fill-current" aria-hidden />
                      </span>
                      {playLabel}
                    </motion.span>
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
