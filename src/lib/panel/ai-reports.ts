import { getDashboardData } from "@/lib/panel/dashboard";

export type AiReportContext = {
  totalCompanies: number;
  openDeals: number;
  openValueUsd: number;
  wonDeals: number;
  wonValueUsd: number;
  overdueFollowUps: number;
  insights: string[];
};

function buildInsights(data: Awaited<ReturnType<typeof getDashboardData>>): string[] {
  const lines: string[] = [];

  if (data.metrics.overdueFollowUps > 0) {
    lines.push(
      `${data.metrics.overdueFollowUps} activity follow-up(s) are overdue — check the Activities screen.`,
    );
  }
  if (data.stageCounts.inquiry > 0) {
    lines.push(`${data.stageCounts.inquiry} new inquiry deal(s) waiting in the Lead Inbox.`);
  }
  if (data.metrics.openDeals === 0) {
    lines.push("No open deals in the pipeline right now.");
  }
  lines.push("Draft a follow-up email for a stalled deal (panel/ai)");
  lines.push("Summarize this week's pipeline movement");

  return lines;
}

export async function getAiReportContext(): Promise<AiReportContext> {
  const data = await getDashboardData();
  return {
    totalCompanies: data.metrics.totalCompanies,
    openDeals: data.metrics.openDeals,
    openValueUsd: data.metrics.openValueUsd,
    wonDeals: data.metrics.wonDeals,
    wonValueUsd: data.metrics.wonValueUsd,
    overdueFollowUps: data.metrics.overdueFollowUps,
    insights: buildInsights(data),
  };
}
