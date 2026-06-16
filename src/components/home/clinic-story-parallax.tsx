"use client";

import { useTranslations } from "next-intl";
import { TextParallaxContentScroll } from "@/components/ui/text-parallax-content-scroll";
import { CLINIC_BANNERS } from "@/lib/visual-assets";

const SLIDE_IMAGES = [
  CLINIC_BANNERS.examHuvitz,
  CLINIC_BANNERS.reception,
  CLINIC_BANNERS.octDiagnostic,
] as const;

const SLIDE_HREFS = ["/services", "/contact", "/health-tourism"] as const;

export function ClinicStoryParallax() {
  const t = useTranslations("home.storyParallax");

  const slides = [0, 1, 2].map((index) => ({
    imgUrl: SLIDE_IMAGES[index] ?? SLIDE_IMAGES[0],
    subheading: t(`slides.${index}.subheading`),
    heading: (
      <>
        {t(`slides.${index}.heading`)}{" "}
        <em className="text-accent-800 not-italic">{t(`slides.${index}.headingAccent`)}</em>
      </>
    ),
    contentTitle: t(`slides.${index}.contentTitle`),
    contentParagraphs: [
      t(`slides.${index}.contentP1`),
      t(`slides.${index}.contentP2`),
    ],
    ctaLabel: t(`slides.${index}.cta`),
    ctaHref: SLIDE_HREFS[index],
  }));

  return <TextParallaxContentScroll slides={slides} />;
}
