"use client";

import { motion } from "framer-motion";
import { Activity, Stethoscope, Users } from "lucide-react";
import type { DoctorWorkload } from "@/lib/panel/clinical-cycle";
import { PanelPhaseBadge } from "@/components/panel/panel-status-badges";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

export function DoctorWorkloadBoard({
  workload,
  onSelectCase,
}: {
  workload: DoctorWorkload[];
  onSelectCase?: (id: string) => void;
}) {
  const { container, item, fadeIn } = usePanelMotion();
  const maxActive = Math.max(...workload.map((w) => w.activeCases), 1);

  return (
    <motion.div {...fadeIn} className="space-y-4">
      <div className="flex items-center gap-2">
        <Stethoscope className="size-5 text-panel-600" aria-hidden />
        <div>
          <h2 className="text-lg font-semibold text-panel-ink">Doktor iş yükü</h2>
          <p className="text-sm text-panel-muted">Aktif vakalar ve bugünkü operasyonlar</p>
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {workload.length === 0 ? (
          <p className="text-sm text-panel-muted">Henüz doktor kaydı yok.</p>
        ) : (
          workload.map((doctor) => {
            const loadPct = Math.round((doctor.activeCases / maxActive) * 100);
            const isHeavy = doctor.activeCases >= 4;

            return (
              <motion.article
                key={doctor.doctorId}
                variants={item}
                className="panel-card overflow-hidden p-4"
              >
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-panel-ink">{doctor.doctorName}</p>
                    <p className="text-xs text-panel-muted">
                      {doctor.todayCases} bugün · {doctor.activeCases} aktif
                    </p>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
                      isHeavy ? "bg-amber-100 text-amber-800" : "bg-panel-100 text-panel-700",
                    )}
                  >
                    <Activity className="size-3" aria-hidden />
                    {isHeavy ? "Yoğun" : "Normal"}
                  </span>
                </div>

                <div className="mb-3 h-2 overflow-hidden rounded-full bg-panel-100">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      isHeavy ? "bg-amber-500" : "bg-panel-500",
                    )}
                    style={{ width: `${Math.max(loadPct, 8)}%` }}
                  />
                </div>

                {doctor.cases.length === 0 ? (
                  <p className="text-xs text-panel-muted">Atanmış aktif vaka yok</p>
                ) : (
                  <ul className="space-y-1.5">
                    {doctor.cases.slice(0, 6).map((c) => (
                      <li key={c.id}>
                        <button
                          type="button"
                          onClick={() => onSelectCase?.(c.id)}
                          className="flex w-full cursor-pointer flex-col gap-1 rounded-lg border border-panel-border bg-panel-50 px-2.5 py-1.5 text-left text-xs hover:border-panel-300 hover:bg-white"
                        >
                          <span className="flex items-center justify-between gap-2">
                            <span className="truncate font-medium text-panel-ink">{c.name}</span>
                            <span className="shrink-0 text-panel-muted">
                              {c.scheduledTime ?? "-"}
                            </span>
                          </span>
                          <PanelPhaseBadge phase={c.carePhase} />
                        </button>
                      </li>
                    ))}
                    {doctor.cases.length > 6 ? (
                      <li className="text-[10px] text-panel-muted">
                        +{doctor.cases.length - 6} vaka daha — Doktorlar sayfasında
                      </li>
                    ) : null}
                  </ul>
                )}
              </motion.article>
            );
          })
        )}
      </motion.div>

      <div className="flex items-start gap-2 rounded-xl border border-sky-200/80 bg-gradient-to-r from-sky-50/80 to-panel-50 p-3 text-xs text-panel-700">
        <Users className="mt-0.5 size-4 shrink-0 text-sky-600" aria-hidden />
        <p>
          Sağlık turizmi koordinasyonu: uluslararası hastalar pre-op aşamasında otomatik triyaj
          kuyruğuna alınır. Doktor ataması operasyon tipine göre yapılır.
        </p>
      </div>
    </motion.div>
  );
}
