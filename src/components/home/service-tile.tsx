"use client";

import { ArrowUpRight, Eye, ScanEye, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { OptimizedImage } from "@/components/ui/optimized-image";
import {
  getServiceVisual,
  getServiceVisualAlt,
} from "@/lib/visual-assets";
import { cn } from "@/lib/utils";
import { formatEyebrow } from "@/lib/text";
import type { Service } from "@/payload-types";

type ServiceCategory = Service["category"];

const categoryIcons: Record<ServiceCategory, typeof Eye> = {
  examination: Eye,
  surgery: ScanEye,
  oculofacial: Sparkles,
};

export function ServiceTile({
  service,
  categoryLabel,
  learnMoreLabel,
  locale,
  className,
  featured = false,
  visualSrc,
}: {
  service: Service;
  categoryLabel: string;
  locale: string;
  learnMoreLabel: string;
  className?: string;
  featured?: boolean;
  visualSrc?: string;
}) {
  const reduced = useReducedMotion();
  const Icon = categoryIcons[service.category];
  const imageSrc = visualSrc ?? getServiceVisual(service.slug, service.category);
  const imageAlt = getServiceVisualAlt(service.title, service.category);

  return (
    <motion.div
      whileHover={
        reduced
          ? undefined
          : {
              scale: 1.012,
              y: -2,
            }
      }
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
      className={cn("group h-full", className)}
    >
      <Link
        href={`/services/${service.slug}`}
        className="relative flex h-full min-h-[220px] cursor-pointer flex-col justify-end overflow-hidden rounded-2xl border border-cream-300/60 shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40"
      >
        <OptimizedImage
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          className="transition-transform duration-700 group-hover:scale-[1.04]"
          containerClassName="absolute inset-0"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-primary-950/50 via-primary-950/10 to-transparent"
        />

        <div className="relative z-[1] flex flex-col justify-between p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <span
              className="glass-panel inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ink-800"
              lang={locale}
            >
              {formatEyebrow(categoryLabel, locale)}
            </span>
            <span className="glass-panel inline-flex size-8 shrink-0 items-center justify-center rounded-xl text-ink-700">
              <Icon className="size-3.5" aria-hidden />
            </span>
          </div>

          <div className="glass-panel mt-3 rounded-xl p-4 sm:p-4">
            <h3
              className={cn(
                "font-semibold text-ink-950",
                featured ? "text-xl sm:text-2xl" : "text-lg",
              )}
            >
              {service.title}
            </h3>
            {service.excerpt ? (
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-600">
                {service.excerpt}
              </p>
            ) : null}
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent-600 transition-colors group-hover:text-accent-700">
              {learnMoreLabel}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
