"use client";

import { useMemo, useState } from "react";
import { DoctorWorkloadBoard } from "@/components/panel/doctor-workload-board";
import { PatientCycleTimeline } from "@/components/panel/patient-cycle-timeline";
import { RequestDetailDrawer } from "@/components/panel/request-detail-drawer";
import type { DoctorWorkload, PatientCycle } from "@/lib/panel/clinical-cycle";
import type { RecentRequest } from "@/lib/panel/dashboard";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import { cn } from "@/lib/utils";

export function PanelOperationsView({
  doctorWorkload,
  patientCycles,
  todaySchedule,
  unassigned,
  doctors,
}: {
  doctorWorkload: DoctorWorkload[];
  patientCycles: PatientCycle[];
  todaySchedule: PatientCycle[];
  unassigned: RecentRequest[];
  doctors: PanelFormOption[];
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "today" | "unassigned">("all");

  const selectedPatient = useMemo(
    () => patientCycles.find((p) => p.id === selectedId) ?? null,
    [patientCycles, selectedId],
  );

  const list =
    filter === "today"
      ? todaySchedule
      : filter === "unassigned"
        ? patientCycles.filter((p) => !p.assignedDoctorId && p.status === "new")
        : patientCycles;

  const drawerRequest: RecentRequest | null =
    editOpen && selectedPatient ? selectedPatient : null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-panel-ink sm:text-3xl">
          Operasyonlar
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-panel-muted">
          Doktor–hasta eşleştirmesi, operasyon aşamaları ve hasta döngüsü. Alerji, geliş saati ve
          klinik sonuçlar tek timeline&apos;da.
        </p>
      </div>

      <DoctorWorkloadBoard
        workload={doctorWorkload}
        onSelectCase={(id) => setSelectedId(id)}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <section className="panel-card-lg p-4 sm:p-5 lg:col-span-2">
          <div className="mb-4 flex flex-wrap gap-2">
            {(
              [
                ["all", "Tüm hastalar"],
                ["today", "Bugün"],
                ["unassigned", "Atanmamış"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={cn(
                  "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                  filter === key
                    ? "bg-panel-600 text-white"
                    : "bg-panel-100 text-panel-700 hover:bg-panel-200",
                )}
              >
                {label}
                {key === "unassigned" && unassigned.length > 0 ? ` (${unassigned.length})` : ""}
              </button>
            ))}
          </div>

          <ul className="max-h-[32rem] space-y-2 overflow-y-auto">
            {list.length === 0 ? (
              <li className="text-sm text-panel-muted">Kayıt bulunamadı.</li>
            ) : (
              list.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(p.id)}
                    className={cn(
                      "w-full cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-colors",
                      selectedId === p.id
                        ? "border-panel-500 bg-panel-50 ring-1 ring-panel-500/30"
                        : "border-panel-border bg-white hover:border-panel-300",
                    )}
                  >
                    <p className="text-sm font-semibold text-panel-ink">{p.name}</p>
                    <p className="text-xs text-panel-muted">
                      {p.serviceTitle ?? "-"}
                      {p.scheduledTime ? ` · ${p.scheduledTime}` : ""}
                    </p>
                    {p.allergies ? (
                      <p className="mt-1 truncate text-xs text-rose-700">⚠ {p.allergies}</p>
                    ) : null}
                  </button>
                </li>
              ))
            )}
          </ul>
        </section>

        <section className="panel-card-lg p-4 sm:p-6 lg:col-span-3">
          {selectedPatient ? (
            <>
              <div className="mb-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setEditOpen(true)}
                  className="cursor-pointer rounded-lg bg-panel-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-panel-700"
                >
                  Kaydı düzenle
                </button>
              </div>
              <PatientCycleTimeline patient={selectedPatient} />
            </>
          ) : (
            <div className="flex h-full min-h-[16rem] flex-col items-center justify-center text-center">
              <p className="text-sm font-medium text-panel-ink">Hasta seçin</p>
              <p className="mt-1 max-w-xs text-xs text-panel-muted">
                Soldan bir hasta seçerek operasyon döngüsünü, alerjileri ve klinik notları görün.
              </p>
            </div>
          )}
        </section>
      </div>

      <RequestDetailDrawer
        request={drawerRequest}
        doctors={doctors}
        onClose={() => setEditOpen(false)}
        showClinicalForm
      />
    </div>
  );
}
