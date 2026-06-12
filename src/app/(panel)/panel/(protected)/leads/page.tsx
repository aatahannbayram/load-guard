import { getLeadsPipeline } from "@/lib/panel/leads";
import { getPanelFormOptions } from "@/lib/panel/nav-counts";
import { PanelLeadsView } from "@/components/panel/panel-leads-view";

export default async function PanelLeadsPage() {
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
