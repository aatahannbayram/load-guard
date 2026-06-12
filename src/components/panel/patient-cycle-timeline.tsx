"use client";

import { AlertTriangle, CheckCircle2, Circle } from "lucide-react";
import type { PatientCycle } from "@/lib/panel/clinical-cycle";
import { phaseLabels } from "@/lib/panel/clinical-cycle";
import { cn } from "@/lib/utils";

export function PatientCycleTimeline({ patient }: { patient: PatientCycle }) {
  const currentIndex = patient.cycleSteps.findIndex((s) => !s.done && s.at);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-panel-border bg-panel-50/80 p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-lg font-semibold text-panel-ink">{patient.name}</p>
            <p className="text-sm text-panel-muted">
              {patient.serviceTitle ?? "Hizmet belirtilmedi"}
              {patient.preferredDate
                ? ` · ${new Date(patient.preferredDate).toLocaleDateString("tr-TR")}`
                : ""}
              {patient.scheduledTime ? ` · ${patient.scheduledTime}` : ""}
            </p>
          </div>
          {patient.doctorName ? (
            <span className="rounded-lg bg-panel-600 px-2.5 py-1 text-xs font-semibold text-white">
              Dr. {patient.doctorName}
            </span>
          ) : (
            <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
              Doktor bekliyor
            </span>
          )}
        </div>

        {patient.allergies ? (
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
            <div>
              <p className="font-semibold">Alerji / uyarı</p>
              <p>{patient.allergies}</p>
            </div>
          </div>
        ) : null}

        {patient.operationReason ? (
          <p className="mt-3 text-sm text-panel-700">
            <span className="font-semibold text-panel-ink">Operasyon gerekçesi: </span>
            {patient.operationReason}
          </p>
        ) : null}

        {patient.clinicalOutcome ? (
          <p className="mt-2 text-sm text-emerald-800">
            <span className="font-semibold">Sonuç: </span>
            {patient.clinicalOutcome}
          </p>
        ) : null}
      </div>

      <ol className="relative space-y-0 border-l-2 border-panel-200 pl-4">
        {patient.cycleSteps.map((step, index) => {
          const isCurrent =
            index === currentIndex ||
            (currentIndex === -1 && index === patient.cycleSteps.length - 1 && step.done);
          const isPast = step.done;

          return (
            <li key={step.id} className="relative pb-4 last:pb-0">
              <span
                className={cn(
                  "absolute -left-[calc(0.5rem+5px)] top-0.5 flex size-5 items-center justify-center rounded-full border-2 bg-panel-surface",
                  isPast && "border-emerald-500 text-emerald-600",
                  isCurrent && !isPast && "border-panel-600 text-panel-600",
                  !isPast && !isCurrent && "border-panel-200 text-panel-300",
                )}
              >
                {isPast ? (
                  <CheckCircle2 className="size-3.5" aria-hidden />
                ) : (
                  <Circle className="size-3" aria-hidden />
                )}
              </span>
              <div className={cn("ml-2", !isPast && !isCurrent && "opacity-50")}>
                <p className="text-sm font-semibold text-panel-ink">
                  {phaseLabels[step.phase] ?? step.label}
                </p>
                {step.at ? (
                  <p className="text-xs text-panel-muted">
                    {new Date(step.at).toLocaleString("tr-TR")}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>

      {patient.clinicalNotes ? (
        <div className="rounded-lg border border-panel-border bg-white p-3 text-sm text-panel-700">
          <p className="mb-1 text-xs font-semibold uppercase text-panel-muted">Klinik not</p>
          {patient.clinicalNotes}
        </div>
      ) : null}
    </div>
  );
}
