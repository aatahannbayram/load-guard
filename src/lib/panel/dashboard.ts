import { getAllActivities, getAllCompanies, getAllDeals, companyName, DEAL_STAGES, type DealStage } from "@/lib/panel/crm-data";
import type { Activity, Deal } from "@/payload-types";

export type DealStageCounts = Record<DealStage, number>;

export type DashboardMetrics = {
  totalCompanies: number;
  openDeals: number;
  openValueUsd: number;
  wonDeals: number;
  wonValueUsd: number;
  wonCostUsd: number;
  wonMarginUsd: number;
  wonMarginPct: number | null;
  overdueFollowUps: number;
};

export type UpcomingFollowUp = {
  id: number;
  content: string;
  type: Activity["type"];
  followUpDate: string;
  companyLabel: string;
};

export type RecentDeal = {
  id: number;
  title: string;
  companyLabel: string;
  stage: DealStage;
  valueUsd: number | null;
  costUsd: number | null;
  marginUsd: number | null;
  containerCount: number | null;
  createdAt: string;
};

export type StageFunnelPoint = {
  stage: DealStage;
  count: number;
  valueUsd: number;
  costUsd: number;
};

export type TopCompany = {
  id: number;
  name: string;
  dealCount: number;
  valueUsd: number;
  marginUsd: number;
};

export type DashboardData = {
  metrics: DashboardMetrics;
  stageCounts: DealStageCounts;
  stageFunnel: StageFunnelPoint[];
  topCompanies: TopCompany[];
  recentDeals: RecentDeal[];
  upcomingFollowUps: UpcomingFollowUp[];
};

const OPEN_STAGES: DealStage[] = ["inquiry", "qualified", "sample_quote", "negotiation"];

function activityCompanyLabel(activity: Activity): string {
  if (activity.company && typeof activity.company !== "number") return activity.company.name;
  if (activity.deal && typeof activity.deal !== "number") return companyName(activity.deal.company);
  return "—";
}

function dealCompanyId(deal: Deal): number | null {
  return deal.company && typeof deal.company !== "number" ? deal.company.id : ((deal.company as number) ?? null);
}

export async function getDashboardData(): Promise<DashboardData> {
  const [deals, companies, activities] = await Promise.all([
    getAllDeals(),
    getAllCompanies(),
    getAllActivities(),
  ]);

  const stageCounts = DEAL_STAGES.reduce((acc, stage) => {
    acc[stage] = 0;
    return acc;
  }, {} as DealStageCounts);

  const stageFunnelMap = DEAL_STAGES.reduce(
    (acc, stage) => {
      acc[stage] = { stage, count: 0, valueUsd: 0, costUsd: 0 };
      return acc;
    },
    {} as Record<DealStage, StageFunnelPoint>,
  );

  const companyTotals = new Map<number, { dealCount: number; valueUsd: number; marginUsd: number }>();

  let openDeals = 0;
  let openValueUsd = 0;
  let wonDeals = 0;
  let wonValueUsd = 0;
  let wonCostUsd = 0;

  for (const deal of deals) {
    const stage = deal.stage as DealStage;
    if (stage in stageCounts) stageCounts[stage] += 1;
    if (stage in stageFunnelMap) {
      stageFunnelMap[stage].count += 1;
      stageFunnelMap[stage].valueUsd += deal.valueUsd ?? 0;
      stageFunnelMap[stage].costUsd += deal.costUsd ?? 0;
    }
    if (OPEN_STAGES.includes(stage)) {
      openDeals += 1;
      openValueUsd += deal.valueUsd ?? 0;
    }
    if (stage === "won") {
      wonDeals += 1;
      wonValueUsd += deal.valueUsd ?? 0;
      wonCostUsd += deal.costUsd ?? 0;
    }

    if (stage !== "lost") {
      const companyId = dealCompanyId(deal);
      if (companyId != null) {
        const entry = companyTotals.get(companyId) ?? { dealCount: 0, valueUsd: 0, marginUsd: 0 };
        entry.dealCount += 1;
        entry.valueUsd += deal.valueUsd ?? 0;
        entry.marginUsd += (deal.valueUsd ?? 0) - (deal.costUsd ?? 0);
        companyTotals.set(companyId, entry);
      }
    }
  }

  const wonMarginUsd = wonValueUsd - wonCostUsd;
  const wonMarginPct = wonValueUsd > 0 ? (wonMarginUsd / wonValueUsd) * 100 : null;

  const now = new Date();
  const overdueFollowUps = activities.filter(
    (a) => !a.isDone && a.followUpDate && new Date(a.followUpDate) <= now,
  ).length;

  const recentDeals: RecentDeal[] = deals.slice(0, 10).map((deal: Deal) => ({
    id: deal.id,
    title: deal.title,
    companyLabel: companyName(deal.company),
    stage: deal.stage as DealStage,
    valueUsd: deal.valueUsd ?? null,
    costUsd: deal.costUsd ?? null,
    marginUsd: deal.valueUsd != null && deal.costUsd != null ? deal.valueUsd - deal.costUsd : null,
    containerCount: deal.containerCount ?? null,
    createdAt: deal.createdAt,
  }));

  const upcomingFollowUps: UpcomingFollowUp[] = activities
    .filter((a) => !a.isDone && a.followUpDate)
    .sort((a, b) => (a.followUpDate ?? "").localeCompare(b.followUpDate ?? ""))
    .slice(0, 8)
    .map((a) => ({
      id: a.id,
      content: a.content,
      type: a.type,
      followUpDate: a.followUpDate as string,
      companyLabel: activityCompanyLabel(a),
    }));

  const companyById = new Map(companies.map((c) => [c.id, c.name]));
  const topCompanies: TopCompany[] = Array.from(companyTotals.entries())
    .map(([id, totals]) => ({ id, name: companyById.get(id) ?? "—", ...totals }))
    .sort((a, b) => b.valueUsd - a.valueUsd)
    .slice(0, 5);

  return {
    metrics: {
      totalCompanies: companies.length,
      openDeals,
      openValueUsd,
      wonDeals,
      wonValueUsd,
      wonCostUsd,
      wonMarginUsd,
      wonMarginPct,
      overdueFollowUps,
    },
    stageCounts,
    stageFunnel: DEAL_STAGES.map((stage) => stageFunnelMap[stage]),
    topCompanies,
    recentDeals,
    upcomingFollowUps,
  };
}
