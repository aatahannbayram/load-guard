"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, ExternalLink, Globe, Stethoscope, Users } from "lucide-react";
import type { DoctorPanelRow } from "@/lib/panel/content-hub";
import type { RecentRequest } from "@/lib/panel/dashboard";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import { RequestDetailDrawer } from "@/components/panel/request-detail-drawer";
import {
  PanelPhaseBadge,
  PanelStatusBadge,
  PanelTypeBadge,
} from "@/components/panel/panel-status-badges";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

function formatDate(date?: string | null) {
  if (!date) return "—";
  return new Date(`${date.slice(0, 10)}T12:00:00`).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "short",
  });
}

function PatientRow({
  patient,
  onSelect,
}: {
  patient: RecentRequest;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex w-full cursor-pointer flex-col gap-1.5 rounded-xl border border-panel-border bg-panel-50 px-3 py-2.5 text-left transition-colors hover:border-panel-300 hover:bg-white"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-semibold text-panel-ink">{patient.name}</p>
        {patient.scheduledTime ? (
          <span className="shrink-0 rounded-md bg-panel-200 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-panel-800">
            {patient.scheduledTime}
          </span>
        ) : null}
      </div>
      <p className="text-xs text-panel-muted">
        {patient.serviceTitle ?? "Hizmet belirtilmedi"}
        {patient.preferredDate ? ` · ${formatDate(patient.preferredDate)}` : ""}
      </p>
      <div className="flex flex-wrap items-center gap-1">
        <PanelTypeBadge type={patient.type} />
        <PanelStatusBadge status={patient.status} />
        <PanelPhaseBadge phase={patient.carePhase} />
      </div>
      {patient.allergies ? (
        <p className="truncate text-xs text-rose-700">⚠ {patient.allergies}</p>
      ) : null}
      {patient.clinicalNotes ? (
        <p className="line-clamp-2 text-xs text-panel-muted">{patient.clinicalNotes}</p>
      ) : null}
    </button>
  );
}

function DoctorCard({
  doctor,
  expanded,
  onToggle,
  onSelectPatient,
}: {
  doctor: DoctorPanelRow;
  expanded: boolean;
  onToggle: () => void;
  onSelectPatient: (patient: RecentRequest) => void;
}) {
  const { item } = usePanelMotion();
  const todayCases = doctor.cases.filter(
    (c) => c.preferredDate?.slice(0, 10) === new Date().toISOString().slice(0, 10),
  );

  return (
    <motion.article variants={item} className="panel-card overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full cursor-pointer items-start gap-3 p-4 text-left hover:bg-panel-50/60"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-panel-100 text-panel-700">
          <Stethoscope className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-semibold text-panel-ink">{doctor.name}</p>
              {doctor.specialty ? (
                <p className="text-xs text-panel-muted">{doctor.specialty}</p>
              ) : null}
            </div>
            <ChevronDown
              className={cn(
                "size-5 shrink-0 text-panel-muted transition-transform",
                expanded && "rotate-180",
              )}
            />
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-panel-50 px-2 py-1.5">
              <dt className="text-panel-muted">Aktif vaka</dt>
              <dd className="font-bold tabular-nums text-panel-ink">{doctor.activeCases}</dd>
            </div>
            <div className="rounded-lg bg-panel-50 px-2 py-1.5">
              <dt className="text-panel-muted">Bugün</dt>
              <dd className="font-bold tabular-nums text-panel-ink">{doctor.todayCases}</dd>
            </div>
          </dl>
        </div>
      </button>

      {expanded ? (
        <div className="border-t border-panel-border px-4 pb-4 pt-3">
          <div className="mb-3 flex flex-wrap gap-2">
            <Link
              href={`/panel/doctors/${doctor.id}`}
              className="inline-flex items-center gap-1 rounded-lg bg-panel-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-panel-700"
            >
              Detaylı profil
            </Link>
            <a
              href={doctor.publicHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-panel-border px-3 py-1.5 text-xs font-medium text-panel-ink hover:bg-panel-50"
            >
              <Globe className="size-3.5" />
              Sitede gör
            </a>
          </div>

          {doctor.cases.length === 0 ? (
            <p className="text-sm text-panel-muted">Atanmış aktif hasta yok.</p>
          ) : (
            <div className="space-y-3">
              {todayCases.length > 0 ? (
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-panel-muted">
                    Bugün ({todayCases.length})
                  </p>
                  <ul className="space-y-2">
                    {todayCases.map((patient) => (
                      <li key={patient.id}>
                        <PatientRow patient={patient} onSelect={() => onSelectPatient(patient)} />
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {doctor.cases.filter(
                (c) => c.preferredDate?.slice(0, 10) !== new Date().toISOString().slice(0, 10),
              ).length > 0 ? (
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-panel-muted">
                    Diğer aktif vakalar
                  </p>
                  <ul className="max-h-80 space-y-2 overflow-y-auto">
                    {doctor.cases
                      .filter(
                        (c) =>
                          c.preferredDate?.slice(0, 10) !==
                          new Date().toISOString().slice(0, 10),
                      )
                      .map((patient) => (
                        <li key={patient.id}>
                          <PatientRow
                            patient={patient}
                            onSelect={() => onSelectPatient(patient)}
                          />
                        </li>
                      ))}
                  </ul>
                </div>
              ) : null}
            </div>
          )}
        </div>
      ) : null}
    </motion.article>
  );
}

export function PanelDoctorsView({
  doctors,
  formDoctors,
}: {
  doctors: DoctorPanelRow[];
  formDoctors: PanelFormOption[];
}) {
  const { fadeIn, container } = usePanelMotion();
  const [expandedId, setExpandedId] = useState<number | null>(
    doctors[0]?.id ?? null,
  );
  const [selectedPatient, setSelectedPatient] = useState<RecentRequest | null>(null);

  const totalActive = useMemo(
    () => doctors.reduce((sum, d) => sum + d.activeCases, 0),
    [doctors],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-panel-ink sm:text-3xl">
            Doktorlar
          </h1>
          <p className="mt-1 text-sm text-panel-muted">
            Ekip listesi, atanmış hastalar ve klinik durumları · {totalActive} aktif vaka
          </p>
        </div>
        <Link
          href="/admin/collections/doctors"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-panel-border bg-panel-surface px-4 py-2 text-sm font-semibold text-panel-ink shadow-sm hover:bg-panel-50"
        >
          <ExternalLink className="size-4" />
          CMS — Doktor profilleri
        </Link>
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-sky-200/80 bg-gradient-to-r from-sky-50/80 to-panel-50 p-3 text-xs text-panel-700">
        <Users className="mt-0.5 size-4 shrink-0 text-sky-600" aria-hidden />
        <p>
          Doktor kartını genişleterek hastaları görün veya &quot;Detaylı profil&quot; ile finans,
          memnuniyet ve tüm vaka geçmişine gidin.
        </p>
      </div>

      <motion.div
        {...fadeIn}
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-4 lg:grid-cols-2"
      >
        {doctors.length === 0 ? (
          <p className="text-sm text-panel-muted">Henüz doktor kaydı yok.</p>
        ) : (
          doctors.map((doc) => (
            <DoctorCard
              key={doc.id}
              doctor={doc}
              expanded={expandedId === doc.id}
              onToggle={() => setExpandedId((id) => (id === doc.id ? null : doc.id))}
              onSelectPatient={setSelectedPatient}
            />
          ))
        )}
      </motion.div>

      <RequestDetailDrawer
        request={selectedPatient}
        doctors={formDoctors}
        onClose={() => setSelectedPatient(null)}
        showClinicalForm
      />
    </div>
  );
}
