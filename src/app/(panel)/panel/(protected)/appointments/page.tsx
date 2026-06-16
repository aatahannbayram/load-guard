import { getPanelListData } from "@/lib/panel/dashboard";
import { parsePanelPeriod } from "@/lib/panel/filters";
import { PanelListView } from "@/components/panel/panel-list-view";
import { requirePanelPermission } from "@/lib/panel/auth";

export default async function PanelAppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string; q?: string }>;
}) {
  await requirePanelPermission("appointments");
  const params = await searchParams;
  const period = parsePanelPeriod(params.period);
  const search = params.q ?? "";
  const { requests, formOptions } = await getPanelListData({
    period,
    search,
    type: "appointment",
  });

  return (
    <PanelListView
      title="Randevular"
      description="Randevu formu üzerinden gelen tüm talepler."
      requests={requests}
      period={period}
      search={search}
      basePath="/panel/appointments"
      doctors={formOptions.doctors}
    />
  );
}
