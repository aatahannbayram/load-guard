import { getPanelListData } from "@/lib/panel/dashboard";
import { parsePanelPeriod } from "@/lib/panel/filters";
import { PanelListView } from "@/components/panel/panel-list-view";

export default async function PanelHealthTourismPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string; q?: string }>;
}) {
  const params = await searchParams;
  const period = parsePanelPeriod(params.period);
  const search = params.q ?? "";
  const { requests, formOptions } = await getPanelListData({
    period,
    search,
    type: "health-tourism",
  });

  return (
    <PanelListView
      title="Sağlık Turizmi"
      description="Uluslararası hasta talepleri, seyahat, tercüman ve konaklama koordinasyonu."
      requests={requests}
      period={period}
      search={search}
      basePath="/panel/health-tourism"
      doctors={formOptions.doctors}
    />
  );
}
