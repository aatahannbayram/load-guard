import type { Appointment, HealthTourismRequest } from "@/payload-types";

export type ClinicCurrency = "eur" | "usd" | "try" | "all";
export type PaymentStatus = "unpaid" | "partial" | "paid";
export type LeadStage =
  | "inquiry"
  | "contacted"
  | "qualified"
  | "proposal"
  | "won"
  | "lost";
export type LeadPriority = "low" | "normal" | "high";

export type FinancialFields = {
  quotedPrice?: number | null;
  doctorPayout?: number | null;
  otherCosts?: number | null;
  currency?: ClinicCurrency | null;
  paymentStatus?: PaymentStatus | null;
  clinicRevenue?: number | null;
};

export type CrmFields = {
  leadStage?: LeadStage | null;
  leadPriority?: LeadPriority | null;
  followUpDate?: string | null;
  crmNotes?: string | null;
};

export const leadStageLabels: Record<LeadStage, string> = {
  inquiry: "Yeni talep",
  contacted: "İletişim",
  qualified: "Nitelikli",
  proposal: "Teklif",
  won: "Kazanıldı",
  lost: "Kaybedildi",
};

export const leadStageOrder: LeadStage[] = [
  "inquiry",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "lost",
];

export const currencySymbols: Record<ClinicCurrency, string> = {
  eur: "€",
  usd: "$",
  try: "₺",
  all: "L",
};

export function computeClinicRevenue(
  quoted?: number | null,
  doctorPayout?: number | null,
  otherCosts?: number | null,
): number | null {
  if (quoted == null || Number.isNaN(quoted)) return null;
  const payout = doctorPayout ?? 0;
  const costs = otherCosts ?? 0;
  return Math.round((quoted - payout - costs) * 100) / 100;
}

export function extractFinancial(doc: Appointment | HealthTourismRequest): FinancialFields {
  const quotedPrice = doc.quotedPrice ?? null;
  const doctorPayout = doc.doctorPayout ?? null;
  const otherCosts = doc.otherCosts ?? null;
  return {
    quotedPrice,
    doctorPayout,
    otherCosts,
    currency: (doc.currency as ClinicCurrency | undefined) ?? "eur",
    paymentStatus: (doc.paymentStatus as PaymentStatus | undefined) ?? "unpaid",
    clinicRevenue: computeClinicRevenue(quotedPrice, doctorPayout, otherCosts),
  };
}

export function extractCrm(doc: Appointment | HealthTourismRequest): CrmFields {
  return {
    leadStage: (doc.leadStage as LeadStage | undefined) ?? "inquiry",
    leadPriority: (doc.leadPriority as LeadPriority | undefined) ?? "normal",
    followUpDate: doc.followUpDate ?? null,
    crmNotes: doc.crmNotes ?? null,
  };
}

export function formatMoney(amount: number | null | undefined, currency: ClinicCurrency = "eur") {
  if (amount == null) return "-";
  const sym = currencySymbols[currency];
  return `${sym}${amount.toLocaleString("tr-TR", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export type FinanceSummary = {
  totalQuoted: number;
  totalDoctorPayout: number;
  totalOtherCosts: number;
  totalClinicRevenue: number;
  dealCount: number;
  paidCount: number;
  unpaidCount: number;
  avgDealSize: number;
  marginPercent: number;
};

export type FinanceRecord = FinancialFields & {
  id: string;
  name: string;
  type: "appointment" | "health-tourism";
  status: string;
};

function isActiveDeal(status: string) {
  return status !== "cancelled";
}

export function summarizeFinance(
  records: FinanceRecord[],
): FinanceSummary {
  const active = records.filter((r) => isActiveDeal(r.status) && r.quotedPrice != null);
  const totalQuoted = active.reduce((s, r) => s + (r.quotedPrice ?? 0), 0);
  const totalDoctorPayout = active.reduce((s, r) => s + (r.doctorPayout ?? 0), 0);
  const totalOtherCosts = active.reduce((s, r) => s + (r.otherCosts ?? 0), 0);
  const totalClinicRevenue = active.reduce((s, r) => s + (r.clinicRevenue ?? 0), 0);
  const paidCount = active.filter((r) => r.paymentStatus === "paid").length;
  const unpaidCount = active.filter((r) => r.paymentStatus !== "paid").length;
  const dealCount = active.length;
  const avgDealSize = dealCount ? totalQuoted / dealCount : 0;
  const marginPercent = totalQuoted > 0 ? (totalClinicRevenue / totalQuoted) * 100 : 0;

  return {
    totalQuoted: Math.round(totalQuoted * 100) / 100,
    totalDoctorPayout: Math.round(totalDoctorPayout * 100) / 100,
    totalOtherCosts: Math.round(totalOtherCosts * 100) / 100,
    totalClinicRevenue: Math.round(totalClinicRevenue * 100) / 100,
    dealCount,
    paidCount,
    unpaidCount,
    avgDealSize: Math.round(avgDealSize * 100) / 100,
    marginPercent: Math.round(marginPercent * 10) / 10,
  };
}
