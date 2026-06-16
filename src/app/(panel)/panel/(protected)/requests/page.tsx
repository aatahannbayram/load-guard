import { getPanelListData } from "@/lib/panel/dashboard";
import { parsePanelPeriod } from "@/lib/panel/filters";
import { PanelListView } from "@/components/panel/panel-list-view";
import { requirePanelPermission } from "@/lib/panel/auth";
import type { Appointment } from "@/payload-types";

const validStatuses: Appointment["status"][] = ["new", "confirmed", "cancelled"];

export default async function PanelRequestsPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string; q?: string; status?: string }>;
}) {
  await requirePanelPermission("requests");
  const params = await searchParams;
  const period = parsePanelPeriod(params.period);
  const search = params.q ?? "";
  const statusParam = params.status;
  const status = validStatuses.includes(statusParam as Appointment["status"])
    ? (statusParam as Appointment["status"])
    : undefined;

  const { requests, formOptions } = await getPanelListData({
    period,
    search,
    type: "all",
    status,
  });

  return (
    <PanelListView
      title="Talepler"
      description="Randevu ve sağlık turizmi taleplerinin birleşik listesi."
      requests={requests}
      period={period}
      search={search}
      basePath="/panel/requests"
      doctors={formOptions.doctors}
    />
  );
}
