import { getAnalyticsDashboardData } from "@/lib/panel/analytics";
import { requirePanelAiUser } from "@/lib/panel/auth";
import { parsePanelPeriod } from "@/lib/panel/filters";
import { PanelAnalyticsView } from "@/components/panel/panel-analytics-view";

export default async function PanelAnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string }>;
}) {
  const user = await requirePanelAiUser();
  const params = await searchParams;
  const period = parsePanelPeriod(params.period);
  const data = await getAnalyticsDashboardData(period);

  return (
    <PanelAnalyticsView
      data={data}
      period={period}
      canEditIntegrations={user.role === "admin"}
    />
  );
}
