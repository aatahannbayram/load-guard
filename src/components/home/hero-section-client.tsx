"use client";

import { useRef } from "react";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PillButtonLink } from "@/components/ui/pill-button-link";
import { ImmersiveFrame } from "@/components/ui/immersive-frame";
import { Reveal } from "@/components/ui/reveal";
import { useLightMotion } from "@/hooks/use-light-motion";

type HeroSectionClientProps = {
  trustLine: string;
  titleStart: string;
  titleAccent: string;
  titleEnd: string;
  subtitle: string;
  bookLabel: string;
  servicesLabel: string;
  phoneLabel: string;
  phoneHref: string;
  heroBgSrc: string;
  fallbackAlt: string;
  leadDoctorName?: string;
  leadDoctorTitle?: string;
  leadDoctorPortrait?: string | null;
  leadDoctorPortraitAlt?: string;
};

export function HeroSectionClient({
  trustLine,
  titleStart,
  titleAccent,
  titleEnd,
  subtitle,
  bookLabel,
  servicesLabel,
  phoneLabel,
  phoneHref,
  heroBgSrc,
  fallbackAlt,
  leadDoctorName,
  leadDoctorTitle,
  leadDoctorPortrait,
  leadDoctorPortraitAlt,
}: HeroSectionClientProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { light } = useLightMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, light ? 0 : 16]);

  return (
    <section ref={sectionRef} className="relative px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto w-full max-w-[90rem]">
        <ImmersiveFrame
          imageSrc={heroBgSrc}
          imageAlt={fallbackAlt}
          priority
          overlay="default"
          className="min-h-[min(78vh,680px)] lg:min-h-[min(82vh,720px)]"
          contentClassName="flex min-h-[inherit] flex-col justify-end lg:justify-center"
        >
          <motion.div
            style={{ y: contentY }}
            className="w-full px-6 py-10 sm:px-10 sm:py-14 lg:max-w-2xl lg:py-16 xl:max-w-3xl"
          >
            <Reveal>
              <p className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-white/90 backdrop-blur-md sm:text-xs">
                <MapPin className="size-3.5 shrink-0 text-accent-300" aria-hidden />
                <span>{trustLine}</span>
              </p>
              <h1 className="text-[clamp(2rem,1.35rem+2.5vw,3.5rem)] font-semibold leading-[1.1] tracking-tight text-white">
                {titleStart}{" "}
                <span className="text-accent-400">{titleAccent}</span> {titleEnd}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                {subtitle}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <PillButtonLink href="/contact" variant="primary">
                  {bookLabel}
                </PillButtonLink>
                <PillButtonLink href="/services" variant="outline">
                  {servicesLabel}
                </PillButtonLink>
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
                >
                  <Phone className="size-4 shrink-0" aria-hidden />
                  {phoneLabel}
                </a>
              </div>

              {leadDoctorPortrait && leadDoctorName ? (
                <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-primary-950/50 p-2 pr-4 backdrop-blur-md">
                  <div className="relative size-12 overflow-hidden rounded-xl border border-white/20">
                    <Image
                      src={leadDoctorPortrait}
                      alt={leadDoctorPortraitAlt ?? leadDoctorName}
                      fill
                      className="object-cover object-top"
                      sizes="48px"
                      priority
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{leadDoctorName}</p>
                    {leadDoctorTitle ? (
                      <p className="text-xs text-white/70">{leadDoctorTitle}</p>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </Reveal>
          </motion.div>
        </ImmersiveFrame>
      </div>
    </section>
  );
}
