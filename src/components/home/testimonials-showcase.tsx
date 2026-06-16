"use client";

import { Star } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { PillButtonLink } from "@/components/ui/pill-button-link";
import { cn } from "@/lib/utils";

export type TestimonialItem = {
  quote: string;
  author: string;
  detail: string;
  tag?: string;
  avatarUrl?: string;
};

type TestimonialsShowcaseProps = {
  items: TestimonialItem[];
  ratingValue: string;
  ratingSuffix: string;
  ratingSummary: string;
  googleRatingLabel?: string;
  viewAllLabel: string;
  carouselLabel: string;
  contactHref?: string;
};

function initialsFor(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function AvatarBadge({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-accent-100 font-semibold text-accent-700",
        className,
      )}
      aria-hidden
    >
      {initialsFor(name) || "?"}
    </span>
  );
}

function StarRow({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="size-3 fill-accent-500 text-accent-500" />
      ))}
    </div>
  );
}

function parseTag(detail: string, tag?: string) {
  if (tag) return tag;
  const part = detail.split("·")[0]?.trim();
  return part || detail;
}

function RatingPanel({
  ratingValue,
  ratingSuffix,
  ratingSummary,
  googleRatingLabel,
  viewAllLabel,
  contactHref,
  items,
}: Pick<
  TestimonialsShowcaseProps,
  | "ratingValue"
  | "ratingSuffix"
  | "ratingSummary"
  | "googleRatingLabel"
  | "viewAllLabel"
  | "contactHref"
> & { items: TestimonialItem[] }) {
  return (
    <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 p-5 shadow-soft xl:min-h-0">
      <div className="relative min-w-0">
        {googleRatingLabel ? (
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">
            {googleRatingLabel}
          </p>
        ) : null}
        <div className="flex items-baseline gap-1 whitespace-nowrap tabular-nums">
          <span className="text-[clamp(2rem,1.75rem+1vw,2.75rem)] font-semibold leading-none tracking-tight text-ink-950">
            {ratingValue}
          </span>
          <span className="text-lg font-medium text-ink-500">{ratingSuffix}</span>
        </div>
        <div className="mt-2">
          <StarRow />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-600">{ratingSummary}</p>
      </div>
      <div className="relative mt-5">
        <div className="mb-3 flex -space-x-2">
          {items.slice(0, 4).map((item) => (
            <AvatarBadge
              key={item.author}
              name={item.author}
              className="size-8 shrink-0 border-2 border-cream-50 text-[11px]"
            />
          ))}
        </div>
        <PillButtonLink href={contactHref ?? "/contact"} magnetic={false} size="sm">
          {viewAllLabel}
        </PillButtonLink>
      </div>
    </div>
  );
}

function ReviewCard({ item }: { item: TestimonialItem }) {
  const reduced = useReducedMotion();
  const tag = parseTag(item.detail, item.tag);

  return (
    <motion.figure
      whileHover={
        reduced
          ? undefined
          : {
              y: -2,
              boxShadow: "0 4px 20px rgb(26 26 26 / 0.08)",
            }
      }
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      className="flex h-full w-[min(100%,16.5rem)] shrink-0 snap-start flex-col rounded-2xl border border-cream-300 bg-cream-50 p-4 shadow-soft sm:w-[17.5rem]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <AvatarBadge name={item.author} className="size-9 shrink-0 text-xs" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink-950">{item.author}</p>
            <p className="truncate text-[11px] text-ink-500">{item.detail}</p>
          </div>
        </div>
        <StarRow />
      </div>
      <blockquote className="mt-3 line-clamp-4 flex-1 text-[13px] leading-relaxed text-ink-700">
        &ldquo;{item.quote}&rdquo;
      </blockquote>
      <div className="mt-3">
        <span className="inline-flex rounded-full bg-accent-50 px-2 py-0.5 text-[10px] font-semibold text-accent-700">
          {tag}
        </span>
      </div>
    </motion.figure>
  );
}

export function TestimonialsShowcase({
  items,
  ratingValue,
  ratingSuffix,
  ratingSummary,
  googleRatingLabel,
  viewAllLabel,
  carouselLabel,
  contactHref = "/contact",
}: TestimonialsShowcaseProps) {
  return (
    <div className="mt-10">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[240px_minmax(0,1fr)] xl:items-start xl:gap-8">
        <Reveal className="min-w-0 xl:sticky xl:top-28">
          <RatingPanel
            ratingValue={ratingValue}
            ratingSuffix={ratingSuffix}
            ratingSummary={ratingSummary}
            googleRatingLabel={googleRatingLabel}
            viewAllLabel={viewAllLabel}
            contactHref={contactHref}
            items={items}
          />
        </Reveal>

        <Reveal delay={0.06} className="min-w-0 overflow-hidden">
          <div
            className={cn(
              "flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory",
              "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            )}
            role="region"
            aria-label={carouselLabel}
          >
            {items.map((item) => (
              <ReviewCard key={`${item.author}-${item.detail}`} item={item} />
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
