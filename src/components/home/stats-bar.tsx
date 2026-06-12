import { getTranslations } from "next-intl/server";
import { StatsBarClient } from "@/components/home/stats-bar-client";

type StatsBarProps = {
  serviceCount: number;
  doctorCount: number;
};

export async function StatsBar({ serviceCount, doctorCount }: StatsBarProps) {
  const t = await getTranslations("home.stats");

  const items = [
    {
      value: t("yearsValue"),
      label: t("years"),
      hint: t("yearsHint"),
      animate: true,
    },
    {
      value: String(serviceCount),
      label: t("services"),
      hint: t("servicesHint"),
      animate: true,
    },
    {
      value: String(doctorCount),
      label: t("specialists"),
      hint: t("specialistsHint"),
      animate: true,
    },
    {
      value: t("countriesValue"),
      label: t("countries"),
      hint: t("countriesHint"),
      animate: true,
    },
  ];

  return <StatsBarClient items={items} />;
}
