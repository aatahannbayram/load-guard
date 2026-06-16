import type { CarePhase, RecentRequest } from "@/lib/panel/dashboard";
import type { ClinicCurrency } from "@/lib/panel/finance";
import type { PanelFormOption } from "@/lib/panel/nav-counts";

export type DoctorDetailMetrics = {
  totalCases: number;
  activeCases: number;
  completedCases: number;
  cancelledCases: number;
  todayCases: number;
  totalQuoted: number;
  totalCollected: number;
  partialCount: number;
  unpaidCount: number;
  totalDoctorPayout: number;
  paidDoctorPayout: number;
  totalClinicRevenue: number;
  avgDealSize: number;
  avgSatisfaction: number | null;
  satisfactionCount: number;
  completionRate: number;
  paidRate: number;
};

export type DoctorCurrencyBreakdown = {
  currency: ClinicCurrency;
  quoted: number;
  collected: number;
  doctorPayout: number;
  clinicRevenue: number;
};

export type DoctorSatisfactionEntry = {
  id: string;
  name: string;
  score: number;
  feedback?: string | null;
  date?: string | null;
  serviceTitle?: string;
};

export type DoctorDetailData = {
  doctor: {
    id: number;
    name: string;
    slug: string;
    title?: string | null;
    specialty?: string | null;
    photoUrl?: string | null;
    publicHref: string;
  };
  metrics: DoctorDetailMetrics;
  currencyBreakdown: DoctorCurrencyBreakdown[];
  phaseBreakdown: Partial<Record<CarePhase, number>>;
  patients: RecentRequest[];
  satisfactionEntries: DoctorSatisfactionEntry[];
  formDoctors: PanelFormOption[];
};
