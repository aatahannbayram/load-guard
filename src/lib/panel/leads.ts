import { companyName, contactName, DEAL_STAGES, getAllDeals, type DealStage } from "@/lib/panel/crm-data";
import type { Deal } from "@/payload-types";

export type DealRow = {
  id: number;
  title: string;
  companyId: number | null;
  companyLabel: string;
  contactLabel?: string;
  stage: DealStage;
  valueUsd: number | null;
  costUsd: number | null;
  marginUsd: number | null;
  containerCount: number | null;
  incoterm: string | null;
  expectedCloseDate: string | null;
  source: string | null;
  createdAt: string;
};

function toRow(deal: Deal): DealRow {
  return {
    id: deal.id,
    title: deal.title,
    companyId:
      deal.company && typeof deal.company !== "number"
        ? deal.company.id
        : ((deal.company as number) ?? null),
    companyLabel: companyName(deal.company),
    contactLabel: contactName(deal.contact),
    stage: deal.stage as DealStage,
    valueUsd: deal.valueUsd ?? null,
    costUsd: deal.costUsd ?? null,
    marginUsd:
      deal.valueUsd != null && deal.costUsd != null ? deal.valueUsd - deal.costUsd : null,
    containerCount: deal.containerCount ?? null,
    incoterm: deal.incoterm ?? null,
    expectedCloseDate: deal.expectedCloseDate ?? null,
    source: deal.source ?? null,
    createdAt: deal.createdAt,
  };
}

/** Lead Inbox: deals still at the inquiry stage. */
export async function getInquiryDeals(): Promise<DealRow[]> {
  const deals = await getAllDeals({ stage: { equals: "inquiry" } });
  return deals.map(toRow);
}

export type DealsPipeline = Record<DealStage, DealRow[]>;

/** Pipeline / Kanban: every deal, grouped by stage. */
export async function getDealsPipeline(): Promise<DealsPipeline> {
  const deals = await getAllDeals();
  const pipeline = DEAL_STAGES.reduce((acc, stage) => {
    acc[stage] = [];
    return acc;
  }, {} as DealsPipeline);

  for (const deal of deals) {
    const row = toRow(deal);
    if (row.stage in pipeline) pipeline[row.stage].push(row);
  }

  return pipeline;
}
