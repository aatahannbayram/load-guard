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
              y: -4,
            }
      }
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={cn("group h-full", className)}
    >
      <Link
        href={`/services/${service.slug}`}
        className={cn(
          "relative flex h-full min-h-[240px] cursor-pointer flex-col overflow-hidden",
          "border border-cream-300/50 shadow-soft",
          "transition-[box-shadow,border-color] duration-500",
          "hover:border-accent-300/40 hover:shadow-lift",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40",
          featured ? "rounded-[1.75rem]" : "rounded-2xl",
        )}
      >
        <OptimizedImage
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 50vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className="scale-100 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          containerClassName="absolute inset-0"
        />

        <div
          aria-hidden
          className={cn(
            "absolute inset-0 bg-gradient-to-t from-primary-950/92 via-primary-950/45 to-primary-950/10",
            featured && "from-primary-950/95 via-primary-950/50",
          )}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-br from-accent-600/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]"
        />

        {featured ? (
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
        ) : null}

        <div className="relative z-[1] flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <span
              className="inline-flex rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/90 backdrop-blur-md"
              lang={locale}
            >
              {formatEyebrow(categoryLabel, locale)}
            </span>
            <span
              className={cn(
                "inline-flex shrink-0 items-center justify-center rounded-xl text-white shadow-glow-brand",
                featured ? "size-10 bg-accent-600" : "size-9 bg-accent-600/90",
              )}
            >
              <Icon className={featured ? "size-4" : "size-3.5"} aria-hidden />
            </span>
          </div>

          <div className="mt-auto pt-10 sm:pt-12">
            <h3
              className={cn(
                "font-semibold tracking-tight text-white",
                featured ? "text-2xl sm:text-[1.75rem]" : "text-lg sm:text-xl",
              )}
            >
              {service.title}
            </h3>
            {service.excerpt ? (
              <p
                className={cn(
                  "mt-2 line-clamp-2 leading-relaxed text-white/75",
                  featured ? "text-sm sm:text-base" : "text-sm",
                )}
              >
                {service.excerpt}
              </p>
            ) : null}
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-300 transition-colors duration-300 group-hover:text-white">
              {learnMoreLabel}
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
