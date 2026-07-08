import { getDealsPipeline } from "@/lib/panel/leads";
import { PanelPipelineView } from "@/components/panel/panel-pipeline-view";
import { requirePanelPermission } from "@/lib/panel/auth";

export default async function PanelPipelinePage() {
  await requirePanelPermission("pipeline");
  const pipeline = await getDealsPipeline();

  return <PanelPipelineView pipeline={pipeline} />;
}
