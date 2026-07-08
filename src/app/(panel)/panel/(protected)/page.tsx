import { getDashboardData } from "@/lib/panel/dashboard";
import { PanelDashboardView } from "@/components/panel/panel-dashboard-view";
import { requirePanelUser } from "@/lib/panel/auth";

export default async function PanelDashboardPage() {
  await requirePanelUser();
  const data = await getDashboardData();

  return <PanelDashboardView data={data} />;
}
