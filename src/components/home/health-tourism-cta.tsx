import { getTranslations } from "next-intl/server";
import { HealthTourismCtaClient } from "@/components/home/health-tourism-cta-client";

export async function HealthTourismCta() {
  const t = await getTranslations("home.healthTourism");

  return (
    <HealthTourismCtaClient
      badge={t("badge")}
      title={t("title")}
      subtitle={t("subtitle")}
      cta={t("cta")}
      imageAlt={t("imageAlt")}
    />
  );
}
