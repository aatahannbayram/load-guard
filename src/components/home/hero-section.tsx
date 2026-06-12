import { getTranslations } from "next-intl/server";
import type { Doctor } from "@/payload-types";
import { getMediaUrl } from "@/lib/media";
import { getDoctorPortrait, CLINIC_BANNERS } from "@/lib/visual-assets";
import { HeroSectionClient } from "@/components/home/hero-section-client";

type HeroSectionProps = {
  leadDoctor?: Doctor | null;
};

export async function HeroSection({ leadDoctor }: HeroSectionProps) {
  const t = await getTranslations("hero");
  const tCommon = await getTranslations("common");
  const tFooter = await getTranslations("footer");

  const portraitSrc =
    getMediaUrl(leadDoctor?.photo, "card") ??
    (leadDoctor ? getDoctorPortrait(leadDoctor.slug) : null);

  return (
    <HeroSectionClient
      trustLine={tCommon("trustLine")}
      titleStart={t("titleStart")}
      titleAccent={t("titleAccent")}
      titleEnd={t("titleEnd")}
      subtitle={t("subtitle")}
      bookLabel={tCommon("bookAppointment")}
      servicesLabel={tCommon("ourServices")}
      phoneLabel={tFooter("phone")}
      phoneHref="tel:+35542337777"
      heroBgSrc={CLINIC_BANNERS.reception}
      fallbackAlt="See Well Eye Clinic, Tirana"
      leadDoctorName={leadDoctor?.name}
      leadDoctorTitle={leadDoctor?.title}
      leadDoctorPortrait={portraitSrc}
      leadDoctorPortraitAlt={
        leadDoctor ? `${leadDoctor.name}, ${leadDoctor.title ?? "Ophthalmologist"}` : undefined
      }
    />
  );
}
