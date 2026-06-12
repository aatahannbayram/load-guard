import { requirePanelUser } from "@/lib/panel/auth";
import { getPanelNavCounts } from "@/lib/panel/nav-counts";
import { getAiReportContext } from "@/lib/panel/ai-reports";
import { PanelShell } from "@/components/panel/panel-shell";

export default async function ProtectedPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, navCounts, aiContext] = await Promise.all([
    requirePanelUser(),
    getPanelNavCounts(),
    getAiReportContext(),
  ]);
  return (
    <PanelShell user={user} navCounts={navCounts} aiContext={aiContext}>
      {children}
    </PanelShell>
  );
}
