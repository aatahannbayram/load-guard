"use client";

import { useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

const IMG_PADDING = 12;

export type TextParallaxSlide = {
  imgUrl: string;
  subheading: string;
  heading: ReactNode;
  contentTitle: string;
  contentParagraphs: string[];
  ctaLabel?: string;
  ctaHref?: ComponentProps<typeof Link>["href"];
};

export type TextParallaxContentScrollProps = {
  slides: TextParallaxSlide[];
  className?: string;
};

export function TextParallaxContentScroll({
  slides,
  className,
}: TextParallaxContentScrollProps) {
  return (
    <section className={cn("overflow-hidden bg-cream-100", className)} aria-label="Clinic story">
      {slides.map((slide, index) => (
        <TextParallaxBlock key={index} {...slide} />
      ))}
    </section>
  );
}

type TextParallaxBlockProps = TextParallaxSlide;

function TextParallaxBlock({
  imgUrl,
  subheading,
  heading,
  contentTitle,
  contentParagraphs,
  ctaLabel,
  ctaHref,
}: TextParallaxBlockProps) {
  return (
    <div
      style={{
        paddingLeft: IMG_PADDING,
        paddingRight: IMG_PADDING,
      }}
    >
      <div className="relative h-[150vh]">
        <StickyImage imgUrl={imgUrl} />
        <OverlayCopy subheading={subheading} heading={heading} />
      </div>
      <ParallaxContentBlock
        title={contentTitle}
        paragraphs={contentParagraphs}
        ctaLabel={ctaLabel}
        ctaHref={ctaHref}
      />
    </div>
  );
}

function StickyImage({ imgUrl }: { imgUrl: string }) {
  const reduced = useReducedMotion();
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["end end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 1], reduced ? [0.55, 0.55] : [1, 0]);

  return (
    <motion.div
      ref={targetRef}
      style={{
        backgroundImage: `url(${imgUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: `calc(100vh - ${IMG_PADDING * 2}px)`,
        top: IMG_PADDING,
        scale,
      }}
      className="sticky z-0 overflow-hidden rounded-[1.75rem] shadow-card"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-primary-950/65 via-primary-950/20 to-transparent"
        style={{ opacity: reduced ? 0.45 : opacity }}
      />
    </motion.div>
  );
}

function OverlayCopy({
  subheading,
  heading,
}: {
  subheading: string;
  heading: ReactNode;
}) {
  const reduced = useReducedMotion();
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [250, -250]);
  const opacity = useTransform(
    scrollYProgress,
    [0.25, 0.5, 0.75],
    reduced ? [1, 1, 1] : [0, 1, 0],
  );

  return (
    <motion.div
      ref={targetRef}
      style={{ y, opacity }}
      className="pointer-events-none absolute left-0 top-0 flex h-screen w-full flex-col items-center justify-center px-6 text-center text-white"
    >
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-accent-400 md:mb-3 md:text-base">
        {subheading}
      </p>
      <h2 className="max-w-4xl text-[clamp(2rem,1.2rem+3vw,4rem)] font-semibold leading-[1.08] tracking-tight text-white">
        {heading}
      </h2>
    </motion.div>
  );
}

function ParallaxContentBlock({
  title,
  paragraphs,
  ctaLabel,
  ctaHref,
}: {
  title: string;
  paragraphs: string[];
  ctaLabel?: string;
  ctaHref?: ComponentProps<typeof Link>["href"];
}) {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 pb-24 pt-12 md:grid-cols-12 md:px-6">
      <h3 className="col-span-1 font-display text-h2 font-medium text-ink-950 md:col-span-4">
        {title}
      </h3>
      <div className="col-span-1 md:col-span-8">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className={cn(
              "text-lead leading-relaxed text-ink-600",
              index < paragraphs.length - 1 ? "mb-4" : "mb-8",
            )}
          >
            {paragraph}
          </p>
        ))}
        {ctaLabel && ctaHref ? (
          <Link
            href={ctaHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-600 px-8 py-3.5 text-sm font-semibold text-white shadow-glow-brand transition-colors hover:bg-accent-700 md:w-fit"
          >
            {ctaLabel}
            <ArrowUpRight className="size-4 shrink-0" aria-hidden />
          </Link>
        ) : null}
      </div>
    </div>
  );
}

/** Demo export, optional standalone preview */
export function TextParallaxContentExample() {
  return (
    <TextParallaxContentScroll
      slides={[
        {
          imgUrl:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2400&auto=format&fit=crop",
          subheading: "Collaborate",
          heading: "Built for all of us.",
          contentTitle: "Additional content explaining the above card here",
          contentParagraphs: [
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, blanditiis soluta eius quam modi aliquam quaerat odit deleniti minima maiores voluptate est ut saepe accusantium maxime doloremque nulla consectetur possimus.",
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium reiciendis blanditiis aliquam aut fugit sint.",
          ],
          ctaLabel: "Learn more",
          ctaHref: "/contact",
        },
      ]}
    />
  );
}
