import { requirePanelAiUser } from "@/lib/panel/auth";
import { PanelAiTools } from "@/components/panel/panel-ai-tools";

export default async function PanelAiPage() {
  await requirePanelAiUser();
  return <PanelAiTools />;
}
