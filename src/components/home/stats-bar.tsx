import { getTranslations } from "next-intl/server";
import { StatsBarClient } from "@/components/home/stats-bar-client";

type StatsBarProps = {
  doctorCount: number;
};

export async function StatsBar({ doctorCount }: StatsBarProps) {
  const t = await getTranslations("home.stats");

  const items = [
    {
      value: t("yearsValue"),
      label: t("years"),
      hint: t("yearsHint"),
      animate: true,
    },
    {
      value: String(doctorCount),
      label: t("doctors"),
      hint: t("doctorsHint"),
      animate: true,
    },
    {
      value: t("branchesValue"),
      label: t("branches"),
      hint: t("branchesHint"),
      animate: false,
    },
    {
      value: t("operationsValue"),
      label: t("operations"),
      hint: t("operationsHint"),
      animate: true,
    },
  ];

  return <StatsBarClient items={items} />;
}
