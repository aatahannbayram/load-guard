import { getInquiryDeals } from "@/lib/panel/leads";
import { PanelLeadsView } from "@/components/panel/panel-leads-view";
import { requirePanelPermission } from "@/lib/panel/auth";

export default async function PanelLeadsPage() {
  await requirePanelPermission("leads");
  const deals = await getInquiryDeals();

  return <PanelLeadsView deals={deals} />;
}
