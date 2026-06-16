import { getLeadsPipeline } from "@/lib/panel/leads";
import { getPanelFormOptions } from "@/lib/panel/nav-counts";
import { PanelLeadsView } from "@/components/panel/panel-leads-view";
import { requirePanelPermission } from "@/lib/panel/auth";

export default async function PanelLeadsPage() {
  await requirePanelPermission("leads");
  const [pipeline, formOptions] = await Promise.all([
    getLeadsPipeline(),
    getPanelFormOptions(),
  ]);

  return (
    <PanelLeadsView
      pipeline={pipeline}
      doctors={formOptions.doctors}
      services={formOptions.services}
    />
  );
}
