"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLightMotion } from "@/hooks/use-light-motion";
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
  /** Top scroll room — video grows while scrolling through this distance */
  scrollExtra?: string;
  /** Hold start scale until this fraction (0–1) of scroll progress */
  growDelay?: number;
  /** Reach full size at this fraction of scroll progress (lower = faster growth) */
  growCompleteAt?: number;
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
  startScale = 0.62,
  scrollExtra = "32svh",
  growDelay = 0,
  growCompleteAt = 0.32,
}: VideoScrollHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { light: lightMotion } = useLightMotion();
  const [active, setActive] = useState(false);

  const shouldAnimate = enableAnimations && !shouldReduceMotion;
  const trackExtra = lightMotion ? "22svh" : scrollExtra;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, (progress) => {
    const clamped = Math.min(Math.max(progress, 0), 1);
    if (clamped <= growDelay) return startScale;

    const growProgress = Math.min(
      (clamped - growDelay) / Math.max(growCompleteAt - growDelay, 0.01),
      1,
    );
    return startScale + easeOutCubic(growProgress) * (1 - startScale);
  });

  const cornerRadius = useTransform(scale, (value) => {
    const t = (value - startScale) / (1 - startScale);
    return `${Math.max(0, 24 - t * 24)}px`;
  });

  const youtubeSrc = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`;

  return (
    <div className={cn("relative bg-cream-50", className)}>
      <div
        ref={containerRef}
        className="relative bg-cream-50"
        style={
          shouldAnimate
            ? { height: `calc(${trackExtra} + 100svh)` }
            : undefined
        }
      >
        {shouldAnimate ? (
          <div
            aria-hidden
            className="bg-cream-50"
            style={{ height: trackExtra }}
          />
        ) : null}

        <div
          className={cn(
            "flex w-full items-center justify-center",
            shouldAnimate
              ? "sticky top-0 z-10 h-svh overflow-hidden bg-cream-50 px-4 sm:px-6"
              : "bg-cream-50 px-4 py-10 sm:px-6 sm:py-12",
          )}
        >
          <motion.div
            className="relative flex w-full max-w-7xl items-center justify-center will-change-transform"
            style={{
              scale: shouldAnimate ? scale : 1,
              transformOrigin: "center center",
            }}
          >
            <motion.div
              className="relative aspect-video w-full overflow-hidden border border-cream-300/80 bg-primary-950 shadow-lift"
              style={shouldAnimate ? { borderRadius: cornerRadius } : undefined}
            >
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
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
