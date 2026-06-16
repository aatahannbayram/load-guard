import { getRevenuePageData } from "@/lib/panel/revenue";
import { PanelRevenueView } from "@/components/panel/panel-revenue-view";
import { parsePanelPeriod } from "@/lib/panel/filters";
import { requirePanelPermission } from "@/lib/panel/auth";

export default async function PanelRevenuePage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string }>;
}) {
  await requirePanelPermission("revenue");
  const params = await searchParams;
  const period = parsePanelPeriod(params.period);
  const { finance, deals, leadGrowth, formOptions } = await getRevenuePageData(period);

  return (
    <PanelRevenueView
      finance={finance}
      deals={deals}
      leadGrowth={leadGrowth}
      doctors={formOptions.doctors}
      period={period}
    />
  );
}
