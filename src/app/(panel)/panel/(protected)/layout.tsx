import { requirePanelUser } from "@/lib/panel/auth";
import { getPanelNavCounts } from "@/lib/panel/nav-counts";
import { getAiReportContext } from "@/lib/panel/ai-reports";
import { getPanelIntl } from "@/lib/panel/locale";
import { resolvePanelPermissions } from "@/lib/panel/permissions";
import { PanelShell } from "@/components/panel/panel-shell";

export default async function ProtectedPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [{ locale, messages }, user, navCounts, aiContext] = await Promise.all([
    getPanelIntl(),
    requirePanelUser(),
    getPanelNavCounts(),
    getAiReportContext(),
  ]);
  const permissions = resolvePanelPermissions(user);
  return (
    <PanelShell
      user={user}
      permissions={permissions}
      navCounts={navCounts}
      aiContext={aiContext}
      locale={locale}
      messages={messages}
    >
      {children}
    </PanelShell>
  );
}
