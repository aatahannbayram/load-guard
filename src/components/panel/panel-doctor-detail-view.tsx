"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Banknote,
  ExternalLink,
  Globe,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import type { DoctorDetailData } from "@/lib/panel/doctor-detail.types";
import { formatMoney } from "@/lib/panel/finance";
import { phaseLabels } from "@/lib/panel/clinical-cycle";
import type { RecentRequest } from "@/lib/panel/dashboard";
import { PanelDoctorAvatar } from "@/components/panel/panel-doctor-avatar";
import { RequestDetailDrawer } from "@/components/panel/request-detail-drawer";
import {
  PanelPhaseBadge,
  PanelStatusBadge,
  PanelTypeBadge,
} from "@/components/panel/panel-status-badges";
import { cn } from "@/lib/utils";

const paymentLabels = {
  unpaid: "Ödenmedi",
  partial: "Kısmi",
  paid: "Ödendi",
} as const;

function MetricCard({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: string;
  hint?: string;
  accent?: "emerald" | "amber" | "sky" | "violet";
}) {
  const accentClass = {
    emerald: "border-emerald-200/80 bg-emerald-50/60",
    amber: "border-amber-200/80 bg-amber-50/60",
    sky: "border-sky-200/80 bg-sky-50/60",
    violet: "border-violet-200/80 bg-violet-50/60",
  }[accent ?? "sky"];

  return (
    <div className={cn("rounded-xl border p-4", accentClass)}>
      <p className="text-xs font-semibold uppercase tracking-wide text-panel-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-panel-ink">{value}</p>
      {hint ? <p className="mt-1 text-xs text-panel-muted">{hint}</p> : null}
    </div>
  );
}

function SatisfactionStars({ score }: { score: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${score} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={cn(
            "size-3.5",
            n <= score ? "fill-amber-400 text-amber-400" : "text-panel-200",
          )}
          aria-hidden
        />
      ))}
    </span>
  );
}

export function PanelDoctorDetailView({
  data,
  isSelf = false,
}: {
  data: DoctorDetailData;
  isSelf?: boolean;
}) {
  const [selectedPatient, setSelectedPatient] = useState<RecentRequest | null>(null);
  const { doctor, metrics, currencyBreakdown, phaseBreakdown, patients, satisfactionEntries } =
    data;

  const primaryCurrency = currencyBreakdown[0]?.currency ?? "eur";

  const phaseRows = useMemo(
    () =>
      Object.entries(phaseBreakdown)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([phase, count]) => ({
          phase: phase as keyof typeof phaseLabels,
          count,
          label: phaseLabels[phase as keyof typeof phaseLabels] ?? phase,
        })),
    [phaseBreakdown],
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-4">
          {!isSelf ? (
            <Link
              href="/panel/doctors"
              className="mt-1 inline-flex cursor-pointer items-center gap-1 rounded-lg border border-panel-border px-2.5 py-1.5 text-xs font-medium text-panel-muted hover:bg-panel-50 hover:text-panel-ink"
            >
              <ArrowLeft className="size-3.5" />
              Doktorlar
            </Link>
          ) : null}
          <PanelDoctorAvatar name={doctor.name} photoUrl={doctor.photoUrl} size="md" />
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight text-panel-ink sm:text-3xl">
              {doctor.name}
            </h1>
            {isSelf ? (
              <p className="text-sm text-panel-muted">Doktor panelim · vaka ve performans özeti</p>
            ) : null}
            {doctor.specialty ? (
              <p className="text-sm text-panel-muted">{doctor.specialty}</p>
            ) : null}
            {doctor.title ? (
              <p className="text-xs text-panel-muted">{doctor.title}</p>
            ) : null}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={doctor.publicHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-panel-border px-4 py-2 text-sm font-medium text-panel-ink hover:bg-panel-50"
          >
            <Globe className="size-4" />
            Sitede gör
          </a>
          {!isSelf ? (
            <Link
              href={`/admin/collections/doctors/${doctor.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-panel-border bg-panel-surface px-4 py-2 text-sm font-semibold text-panel-ink shadow-sm hover:bg-panel-50"
            >
              <ExternalLink className="size-4" />
              CMS — Profil düzenle
            </Link>
          ) : null}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Toplam vaka"
          value={String(metrics.totalCases)}
          hint={`${metrics.activeCases} aktif · ${metrics.todayCases} bugün`}
          accent="sky"
        />
        <MetricCard
          label="Tahsil edilen"
          value={formatMoney(metrics.totalCollected, primaryCurrency)}
          hint={`${metrics.paidRate}% ödendi · ${metrics.unpaidCount} bekliyor`}
          accent="emerald"
        />
        <MetricCard
          label="Doktor hakedişi"
          value={formatMoney(metrics.totalDoctorPayout, primaryCurrency)}
          hint={`Ödenen: ${formatMoney(metrics.paidDoctorPayout, primaryCurrency)}`}
          accent="amber"
        />
        <MetricCard
          label="Memnuniyet"
          value={metrics.avgSatisfaction != null ? `${metrics.avgSatisfaction}/5` : "—"}
          hint={
            metrics.satisfactionCount > 0
              ? `${metrics.satisfactionCount} değerlendirme`
              : "Henüz puan girilmedi"
          }
          accent="violet"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="panel-card-lg p-5 lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <Banknote className="size-5 text-emerald-600" />
            <h2 className="text-lg font-semibold text-panel-ink">Finansal özet</h2>
          </div>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-panel-50 p-3">
              <dt className="text-xs text-panel-muted">Toplam teklif</dt>
              <dd className="text-lg font-bold tabular-nums text-panel-ink">
                {formatMoney(metrics.totalQuoted, primaryCurrency)}
              </dd>
            </div>
            <div className="rounded-xl bg-panel-50 p-3">
              <dt className="text-xs text-panel-muted">Klinik net gelir</dt>
              <dd className="text-lg font-bold tabular-nums text-emerald-700">
                {formatMoney(metrics.totalClinicRevenue, primaryCurrency)}
              </dd>
            </div>
            <div className="rounded-xl bg-panel-50 p-3">
              <dt className="text-xs text-panel-muted">Ort. işlem tutarı</dt>
              <dd className="text-lg font-bold tabular-nums text-panel-ink">
                {formatMoney(metrics.avgDealSize, primaryCurrency)}
              </dd>
            </div>
            <div className="rounded-xl bg-panel-50 p-3">
              <dt className="text-xs text-panel-muted">Tamamlanma oranı</dt>
              <dd className="text-lg font-bold tabular-nums text-panel-ink">
                {metrics.completionRate}%
              </dd>
            </div>
          </dl>
          {currencyBreakdown.length > 1 ? (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[28rem] text-left text-xs">
                <thead>
                  <tr className="border-b border-panel-border text-panel-muted">
                    <th className="py-2 pr-3">Para birimi</th>
                    <th className="py-2 pr-3">Teklif</th>
                    <th className="py-2 pr-3">Tahsilat</th>
                    <th className="py-2 pr-3">Hakediş</th>
                  </tr>
                </thead>
                <tbody>
                  {currencyBreakdown.map((row) => (
                    <tr key={row.currency} className="border-b border-panel-border/60">
                      <td className="py-2 pr-3 font-semibold uppercase">{row.currency}</td>
                      <td className="py-2 pr-3 tabular-nums">
                        {formatMoney(row.quoted, row.currency)}
                      </td>
                      <td className="py-2 pr-3 tabular-nums">
                        {formatMoney(row.collected, row.currency)}
                      </td>
                      <td className="py-2 pr-3 tabular-nums">
                        {formatMoney(row.doctorPayout, row.currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </section>

        <section className="panel-card-lg p-5">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="size-5 text-panel-600" />
            <h2 className="text-lg font-semibold text-panel-ink">Operasyon aşamaları</h2>
          </div>
          {phaseRows.length === 0 ? (
            <p className="text-sm text-panel-muted">Henüz vaka yok.</p>
          ) : (
            <ul className="space-y-2">
              {phaseRows.map(({ phase, count, label }) => (
                <li
                  key={phase}
                  className="flex items-center justify-between rounded-lg bg-panel-50 px-3 py-2"
                >
                  <PanelPhaseBadge phase={phase} />
                  <span className="text-sm font-bold tabular-nums text-panel-ink">{count}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-xs text-panel-muted">
            {metrics.completedCases} tamamlandı · {metrics.cancelledCases} iptal
          </p>
        </section>
      </div>

      <section className="panel-card-lg p-5">
        <div className="mb-4 flex items-center gap-2">
          <Star className="size-5 text-amber-500" />
          <h2 className="text-lg font-semibold text-panel-ink">Memnuniyet & geri bildirim</h2>
        </div>
        {satisfactionEntries.length === 0 ? (
          <p className="text-sm text-panel-muted">
            Henüz memnuniyet puanı veya hasta yorumu girilmemiş. Hasta kaydından 1–5 puan ve geri
            bildirim ekleyebilirsiniz.
          </p>
        ) : (
          <ul className="space-y-3">
            {satisfactionEntries.slice(0, 8).map((entry) => (
              <li
                key={entry.id}
                className="rounded-xl border border-panel-border bg-panel-50 px-4 py-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-panel-ink">{entry.name}</p>
                  {entry.score > 0 ? <SatisfactionStars score={entry.score} /> : null}
                </div>
                {entry.serviceTitle ? (
                  <p className="mt-0.5 text-xs text-panel-muted">{entry.serviceTitle}</p>
                ) : null}
                {entry.feedback ? (
                  <p className="mt-2 text-sm leading-relaxed text-panel-700">{entry.feedback}</p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel-card-lg p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users className="size-5 text-panel-600" />
            <h2 className="text-lg font-semibold text-panel-ink">Atanmış hastalar</h2>
          </div>
          <p className="text-xs text-panel-muted">{patients.length} kayıt</p>
        </div>
        {patients.length === 0 ? (
          <p className="text-sm text-panel-muted">Bu doktora atanmış hasta yok.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr className="border-b border-panel-border text-xs text-panel-muted">
                  <th className="py-2 pr-3">Hasta</th>
                  <th className="py-2 pr-3">Hizmet</th>
                  <th className="py-2 pr-3">Durum</th>
                  <th className="py-2 pr-3">Aşama</th>
                  <th className="py-2 pr-3">Tutar</th>
                  <th className="py-2 pr-3">Ödeme</th>
                  <th className="py-2 pr-3">Memnuniyet</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((patient) => (
                  <tr
                    key={patient.id}
                    className="cursor-pointer border-b border-panel-border/60 hover:bg-panel-50/80"
                    onClick={() => setSelectedPatient(patient)}
                  >
                    <td className="py-2.5 pr-3">
                      <p className="font-semibold text-panel-ink">{patient.name}</p>
                      <p className="text-xs text-panel-muted">
                        {patient.preferredDate?.slice(0, 10) ?? "—"}
                        {patient.scheduledTime ? ` · ${patient.scheduledTime}` : ""}
                      </p>
                    </td>
                    <td className="py-2.5 pr-3 text-xs text-panel-muted">
                      <PanelTypeBadge type={patient.type} />
                      <span className="mt-1 block">{patient.serviceTitle ?? "—"}</span>
                    </td>
                    <td className="py-2.5 pr-3">
                      <PanelStatusBadge status={patient.status} />
                    </td>
                    <td className="py-2.5 pr-3">
                      <PanelPhaseBadge phase={patient.carePhase} />
                    </td>
                    <td className="py-2.5 pr-3 tabular-nums text-xs">
                      {formatMoney(patient.quotedPrice, patient.currency ?? "eur")}
                      {patient.doctorPayout ? (
                        <span className="mt-0.5 block text-panel-muted">
                          Hakediş: {formatMoney(patient.doctorPayout, patient.currency ?? "eur")}
                        </span>
                      ) : null}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={cn(
                          "inline-flex rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase",
                          patient.paymentStatus === "paid"
                            ? "bg-emerald-100 text-emerald-800"
                            : patient.paymentStatus === "partial"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-panel-100 text-panel-600",
                        )}
                      >
                        {paymentLabels[patient.paymentStatus ?? "unpaid"]}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3">
                      {patient.patientSatisfaction ? (
                        <SatisfactionStars score={patient.patientSatisfaction} />
                      ) : (
                        <span className="text-xs text-panel-muted">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <RequestDetailDrawer
        request={selectedPatient}
        doctors={data.formDoctors}
        onClose={() => setSelectedPatient(null)}
        showClinicalForm
      />
    </div>
  );
}
