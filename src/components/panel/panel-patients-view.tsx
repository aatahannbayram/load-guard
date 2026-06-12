"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Plus, UserRound } from "lucide-react";
import Link from "next/link";
import { RequestDetailDrawer } from "@/components/panel/request-detail-drawer";
import { PanelContactActions } from "@/components/panel/panel-contact-actions";
import { ManualPatientDrawer } from "@/components/panel/manual-patient-drawer";
import type { PatientRow } from "@/lib/panel/patients";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import type { RecentRequest } from "@/lib/panel/dashboard";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

const statusStyles: Record<PatientRow["status"], string> = {
  new: "bg-amber-100 text-amber-800",
  confirmed: "bg-panel-100 text-panel-800",
  cancelled: "bg-slate-100 text-slate-600",
};

export function PanelPatientsView({
  patients,
  stats,
  doctors,
  services,
  initialSearch = "",
}: {
  patients: PatientRow[];
  stats: { total: number; active: number; healthTourism: number };
  doctors: PanelFormOption[];
  services: PanelFormOption[];
  initialSearch?: string;
}) {
  const { fadeIn } = usePanelMotion();
  const [selected, setSelected] = useState<RecentRequest | null>(null);
  const [manualOpen, setManualOpen] = useState(false);
  const [search, setSearch] = useState(initialSearch);

  const filtered = search.trim()
    ? patients.filter((p) => {
        const q = search.toLowerCase();
        return [p.name, p.phone, p.email ?? "", p.country ?? ""]
          .join(" ")
          .toLowerCase()
          .includes(q);
      })
    : patients;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-panel-ink sm:text-3xl">
            Hasta listesi
          </h1>
          <p className="mt-1 text-sm text-panel-muted">
            Randevu ve sağlık turizmi kayıtları, manuel ekleme, operasyon ve gelir ile senkron
          </p>
        </div>
        <button
          type="button"
          onClick={() => setManualOpen(true)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-panel-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-panel-700"
        >
          <Plus className="size-4" />
          Yeni hasta ekle
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Toplam kayıt" value={stats.total} />
        <Stat label="Aktif vaka" value={stats.active} />
        <Stat label="Turizm hastası" value={stats.healthTourism} />
      </div>

      <div className="panel-card flex flex-wrap items-center gap-3 p-3">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Ad, telefon, ülke ara…"
          className="panel-input min-w-[12rem] flex-1"
        />
        <Link
          href="/panel/revenue"
          className="text-sm font-semibold text-panel-600 hover:text-panel-800"
        >
          Gelir →
        </Link>
        <Link
          href="/panel/operations"
          className="text-sm font-semibold text-panel-600 hover:text-panel-800"
        >
          Operasyonlar →
        </Link>
      </div>

      <motion.div {...fadeIn} className="panel-card overflow-x-auto">
        {filtered.length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-panel-muted">Hasta kaydı bulunamadı.</p>
        ) : (
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-panel-border bg-panel-50/80 text-xs text-panel-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">Hasta</th>
                <th className="px-4 py-3 font-semibold">Tip</th>
                <th className="px-4 py-3 font-semibold">Aşama</th>
                <th className="px-4 py-3 font-semibold">Doktor</th>
                <th className="px-4 py-3 font-semibold">Durum</th>
                <th className="px-4 py-3 font-semibold">İletişim</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr
                  key={p.id}
                  className="cursor-pointer border-b border-panel-border/80 last:border-0 hover:bg-panel-50/80"
                  onClick={() => setSelected(p)}
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-panel-ink">{p.name}</p>
                    <p className="text-xs text-panel-muted">{p.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-panel-muted">
                    {p.type === "health-tourism" ? "Turizm" : "Randevu"}
                    {p.country ? ` · ${p.country}` : ""}
                  </td>
                  <td className="px-4 py-3 text-panel-muted">{p.carePhaseLabel}</td>
                  <td className="px-4 py-3 text-panel-muted">{p.doctorName ?? "-"}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                        statusStyles[p.status],
                      )}
                    >
                      {p.status === "new" ? "Yeni" : p.status === "confirmed" ? "Onaylı" : "İptal"}
                    </span>
                  </td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <PanelContactActions
                      phone={p.phone}
                      email={p.email}
                      name={p.name}
                      request={p}
                      size="sm"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </motion.div>

      <RequestDetailDrawer
        request={selected}
        doctors={doctors}
        onClose={() => setSelected(null)}
        showClinicalForm
      />

      <ManualPatientDrawer
        open={manualOpen}
        onClose={() => setManualOpen(false)}
        services={services}
        doctors={doctors}
      />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <article className="rounded-xl border border-panel-border bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-panel-muted">{label}</p>
      <p className="mt-1 flex items-center gap-2 text-2xl font-bold tabular-nums text-panel-ink">
        <UserRound className="size-5 text-panel-600" />
        {value}
      </p>
    </article>
  );
}
