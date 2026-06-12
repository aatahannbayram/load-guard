import { getFinanceSummaryFromDb } from "@/lib/panel/finance-server";
import { getLeadGrowthStats } from "@/lib/panel/lead-analytics";
import type { PanelPeriod } from "@/lib/panel/filters";
import { getPatientsList } from "@/lib/panel/patients";

export async function getRevenuePageData(period: PanelPeriod) {
  const [finance, leadGrowth, { patients, formOptions }] = await Promise.all([
    getFinanceSummaryFromDb(),
    getLeadGrowthStats(period),
    getPatientsList(),
  ]);

  const deals = patients
    .filter((p) => p.status !== "cancelled" && p.quotedPrice != null)
    .sort((a, b) => (b.clinicRevenue ?? 0) - (a.clinicRevenue ?? 0));

  return {
    finance,
    deals,
    leadGrowth,
    formOptions,
    period,
  };
}
