import type { RecentRequest } from "@/lib/panel/dashboard";
import type { CrmFields, FinancialFields, LeadStage } from "@/lib/panel/finance";

export type LeadCard = RecentRequest & FinancialFields & CrmFields;

export type LeadsPipeline = {
  stages: Record<LeadStage, LeadCard[]>;
  overdueFollowUps: LeadCard[];
  highPriority: LeadCard[];
  totalActive: number;
};
