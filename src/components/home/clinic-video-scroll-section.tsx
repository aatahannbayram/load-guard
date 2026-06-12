"use client";

import { useTranslations } from "next-intl";
import { VideoScrollHero } from "@/components/ui/video-scroll-hero";
import { CLINIC_VIDEO } from "@/lib/visual-assets";

export function ClinicVideoScrollSection() {
  const t = useTranslations("home.video");

  return (
    <VideoScrollHero
      posterSrc={CLINIC_VIDEO.poster}
      posterAlt={t("posterAlt")}
      youtubeId={CLINIC_VIDEO.youtubeId}
      eyebrow={t("eyebrow")}
      title={t("title")}
      subtitle={t("subtitle")}
      playLabel={t("play")}
      startScale={0.82}
      scrollExtra="min(72svh, 640px)"
      growDelay={0.58}
    />
  );
}
