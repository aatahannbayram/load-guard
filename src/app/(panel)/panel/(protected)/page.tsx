import { redirect } from "next/navigation";
import { getDashboardData } from "@/lib/panel/dashboard";
import { getOperationsData } from "@/lib/panel/operations";
import { PanelDashboardView } from "@/components/panel/panel-dashboard-view";
import { parsePanelPeriod } from "@/lib/panel/filters";
import { requirePanelUser } from "@/lib/panel/auth";

export default async function PanelDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string; q?: string }>;
}) {
  const user = await requirePanelUser();
  if (user.role === "doctor") redirect("/panel/me");
  const params = await searchParams;
  const period = parsePanelPeriod(params.period);
  const search = params.q ?? "";

  const [data, operations] = await Promise.all([
    getDashboardData({ period, search }),
    getOperationsData(),
  ]);

  const healthTourismActive = operations.patientCycles.filter(
    (p) => p.type === "health-tourism" && p.carePhase !== "completed" && p.status !== "cancelled",
  ).length;

  return (
    <PanelDashboardView
      data={data}
      operationsPreview={{
        doctorWorkload: operations.doctorWorkload,
        todayCount: operations.todaySchedule.length,
        healthTourismActive,
      }}
    />
  );
}
