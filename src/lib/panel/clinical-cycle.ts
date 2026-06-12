import type { CarePhase, RecentRequest } from "@/lib/panel/dashboard";

export type PatientCycleStep = {
  id: string;
  label: string;
  phase: CarePhase;
  at?: string;
  done: boolean;
};

export type PatientCycle = RecentRequest & {
  cycleSteps: PatientCycleStep[];
};

export type DoctorWorkload = {
  doctorId: number;
  doctorName: string;
  activeCases: number;
  todayCases: number;
  cases: RecentRequest[];
};

export const phaseOrder: CarePhase[] = [
  "intake",
  "pre-op",
  "operation",
  "post-op",
  "follow-up",
  "completed",
];

export const phaseLabels: Record<CarePhase, string> = {
  intake: "Kayıt & triyaj",
  "pre-op": "Pre-op hazırlık",
  operation: "Operasyon",
  "post-op": "Taburcu öncesi",
  "follow-up": "Kontrol",
  completed: "Tamamlandı",
};

export function buildCycleSteps(
  carePhase: CarePhase | null | undefined,
  updatedAt: string,
): PatientCycleStep[] {
  const phase = carePhase ?? "intake";
  const phaseIndex = phaseOrder.indexOf(phase);

  return phaseOrder.map((p, i) => ({
    id: p,
    label: phaseLabels[p],
    phase: p,
    done: i < phaseIndex,
    at: i === phaseIndex ? updatedAt : undefined,
  }));
}
