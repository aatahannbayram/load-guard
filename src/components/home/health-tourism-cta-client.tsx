"use client";

import Image from "next/image";
import { Globe2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { PillButtonLink } from "@/components/ui/pill-button-link";
import { Reveal } from "@/components/ui/reveal";

import { HEALTH_TOURISM_IMAGES } from "@/lib/visual-assets";

const CTA_IMAGE = HEALTH_TOURISM_IMAGES.tirana;

type HealthTourismCtaClientProps = {
  badge: string;
  title: string;
  subtitle: string;
  cta: string;
  imageAlt: string;
};

export function HealthTourismCtaClient({
  badge,
  title,
  subtitle,
  cta,
  imageAlt,
}: HealthTourismCtaClientProps) {
  const reduced = useReducedMotion();

  return (
    <section className="py-8 lg:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <motion.div
            whileHover={
              reduced
                ? undefined
                : {
                    boxShadow: "0 8px 32px rgb(26 26 26 / 0.1)",
                  }
            }
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="relative overflow-hidden rounded-3xl border border-cream-300 bg-cream-50 shadow-card"
          >
            <div className="grid lg:grid-cols-[1fr_minmax(220px,34%)]">
              <div className="relative px-6 py-10 sm:px-10 sm:py-12 lg:py-14">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-16 top-0 size-48 rounded-full bg-accent-100/80 blur-3xl"
                />
                <div className="relative">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-200 bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-700">
                    <Globe2 className="size-3.5" aria-hidden />
                    {badge}
                  </div>
                  <h2 className="max-w-lg text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-semibold leading-tight tracking-tight text-ink-950">
                    {title}
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-600 sm:text-base">
                    {subtitle}
                  </p>
                  <div className="mt-6">
                    <PillButtonLink href="/health-tourism" variant="primary" magnetic={false}>
                      {cta}
                    </PillButtonLink>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[220px] lg:min-h-full">
                <Image
                  src={CTA_IMAGE}
                  alt={imageAlt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 360px"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-r from-cream-50 via-cream-50/20 to-transparent lg:from-cream-50/90 lg:via-transparent"
                />
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
