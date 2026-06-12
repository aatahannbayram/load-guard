import { getSeoAuditReport } from "@/lib/seo/audit";
import { requirePanelAiUser } from "@/lib/panel/auth";
import { PanelSeoView } from "@/components/panel/panel-seo-view";

export default async function PanelSeoPage() {
  await requirePanelAiUser();
  const report = await getSeoAuditReport();
  return <PanelSeoView report={report} />;
}
