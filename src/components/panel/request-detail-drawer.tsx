"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink } from "lucide-react";
import {
  assignDoctorToRequest,
  updatePatientClinical,
} from "@/actions/panel-requests";
import type { CarePhase, RecentRequest } from "@/lib/panel/dashboard";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import { PatientCycleTimeline } from "@/components/panel/patient-cycle-timeline";
import { PanelContactActions } from "@/components/panel/panel-contact-actions";
import { PanelDrawer } from "@/components/panel/panel-drawer";
import { phaseLabels, type PatientCycle } from "@/lib/panel/clinical-cycle";
import { computeClinicRevenue, formatMoney, leadStageLabels } from "@/lib/panel/finance";
import { buildCycleSteps } from "@/lib/panel/clinical-cycle";
import { cn } from "@/lib/utils";

const statusLabels: Record<RecentRequest["status"], string> = {
  new: "Yeni",
  confirmed: "Onaylandı",
  cancelled: "İptal",
};

const carePhases = Object.entries(phaseLabels) as [CarePhase, string][];

function adminHref(request: RecentRequest) {
  const slug =
    request.type === "health-tourism" ? "health-tourism-requests" : "appointments";
  return `/admin/collections/${slug}/${request.collectionId}`;
}

function collectionSlug(type: RecentRequest["type"]) {
  return type === "health-tourism" ? "health-tourism-requests" : "appointments";
}

function toCycleSteps(request: RecentRequest) {
  return buildCycleSteps(request.carePhase, request.createdAt);
}

export function RequestDetailDrawer({
  request,
  doctors,
  onClose,
  showClinicalForm = false,
}: {
  request: RecentRequest | null;
  doctors: PanelFormOption[];
  onClose: () => void;
  showClinicalForm?: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [doctorId, setDoctorId] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [carePhase, setCarePhase] = useState<CarePhase>("intake");
  const [allergies, setAllergies] = useState("");
  const [operationReason, setOperationReason] = useState("");
  const [clinicalOutcome, setClinicalOutcome] = useState("");
  const [clinicalNotes, setClinicalNotes] = useState("");
  const [quotedPrice, setQuotedPrice] = useState("");
  const [doctorPayout, setDoctorPayout] = useState("");
  const [otherCosts, setOtherCosts] = useState("");
  const [currency, setCurrency] = useState<"eur" | "usd" | "try" | "all">("eur");
  const [paymentStatus, setPaymentStatus] = useState<"unpaid" | "partial" | "paid">("unpaid");
  const [leadStage, setLeadStage] = useState<
    "inquiry" | "contacted" | "qualified" | "proposal" | "won" | "lost"
  >("inquiry");
  const [leadPriority, setLeadPriority] = useState<"low" | "normal" | "high">("normal");
  const [followUpDate, setFollowUpDate] = useState("");
  const [crmNotes, setCrmNotes] = useState("");
  const [patientSatisfaction, setPatientSatisfaction] = useState("");
  const [patientFeedback, setPatientFeedback] = useState("");

  const netRevenue = computeClinicRevenue(
    quotedPrice ? Number(quotedPrice) : null,
    doctorPayout ? Number(doctorPayout) : null,
    otherCosts ? Number(otherCosts) : null,
  );

  useEffect(() => {
    if (!request) return;
    setDoctorId(request.assignedDoctorId ? String(request.assignedDoctorId) : "");
    setScheduledTime(request.scheduledTime ?? "");
    setCarePhase(request.carePhase ?? "intake");
    setAllergies(request.allergies ?? "");
    setOperationReason(request.operationReason ?? "");
    setClinicalOutcome(request.clinicalOutcome ?? "");
    setClinicalNotes(request.clinicalNotes ?? "");
    setQuotedPrice(request.quotedPrice != null ? String(request.quotedPrice) : "");
    setDoctorPayout(request.doctorPayout != null ? String(request.doctorPayout) : "");
    setOtherCosts(request.otherCosts != null ? String(request.otherCosts) : "");
    setCurrency(request.currency ?? "eur");
    setPaymentStatus(request.paymentStatus ?? "unpaid");
    setLeadStage(request.leadStage ?? "inquiry");
    setLeadPriority(request.leadPriority ?? "normal");
    setFollowUpDate(request.followUpDate?.slice(0, 10) ?? "");
    setCrmNotes(request.crmNotes ?? "");
    setPatientSatisfaction(
      request.patientSatisfaction != null ? String(request.patientSatisfaction) : "",
    );
    setPatientFeedback(request.patientFeedback ?? "");
    setMessage(null);
  }, [request]);

  const onAssign = () => {
    if (!request) return;
    startTransition(async () => {
      const result = await assignDoctorToRequest({
        collection: collectionSlug(request.type),
        id: request.collectionId,
        doctorId: doctorId ? Number(doctorId) : null,
      });
      setMessage(result.message ?? null);
      if (result.ok) router.refresh();
    });
  };

  const onSaveClinical = () => {
    if (!request) return;
    startTransition(async () => {
      const result = await updatePatientClinical({
        collection: collectionSlug(request.type),
        id: request.collectionId,
        assignedDoctorId: doctorId ? Number(doctorId) : null,
        scheduledTime,
        carePhase,
        allergies,
        operationReason,
        clinicalOutcome,
        clinicalNotes,
        quotedPrice: quotedPrice ? Number(quotedPrice) : null,
        doctorPayout: doctorPayout ? Number(doctorPayout) : null,
        otherCosts: otherCosts ? Number(otherCosts) : null,
        currency,
        paymentStatus,
        leadStage,
        leadPriority,
        followUpDate: followUpDate || null,
        crmNotes,
        patientSatisfaction: patientSatisfaction ? Number(patientSatisfaction) : null,
        patientFeedback,
      });
      setMessage(result.message ?? null);
      if (result.ok) router.refresh();
    });
  };

  const cyclePatient: PatientCycle | null = request
    ? {
        ...request,
        cycleSteps: toCycleSteps(request),
      }
    : null;

  return (
    <PanelDrawer
      open={Boolean(request)}
      onClose={onClose}
      allowFullscreen
      title={request?.name ?? "Talep"}
      subtitle={
        request
          ? request.type === "health-tourism"
            ? "Sağlık turizmi · hasta döngüsü"
            : "Randevu · hasta döngüsü"
          : undefined
      }
      footer={
        request ? (
          <div className="flex flex-wrap gap-2">
            {showClinicalForm ? (
              <button
                type="button"
                onClick={onSaveClinical}
                disabled={pending}
                className="cursor-pointer rounded-xl bg-panel-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-panel-700 disabled:opacity-60"
              >
                {pending ? "Kaydediliyor…" : "Klinik kaydı kaydet"}
              </button>
            ) : null}
            <Link
              href={adminHref(request)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-panel-border px-4 py-2.5 text-sm font-medium hover:bg-panel-50"
            >
              <ExternalLink className="size-4" />
              CMS
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-panel-border px-4 py-2.5 text-sm font-medium hover:bg-panel-50"
            >
              Kapat
            </button>
          </div>
        ) : undefined
      }
    >
      {request && cyclePatient ? (
        <div className="space-y-5">
          <PatientCycleTimeline patient={cyclePatient} />

          <dl className="grid gap-3 rounded-xl border border-panel-border bg-panel-surface p-4 text-sm">
            <Row label="Telefon" value={request.phone} />
            {request.country ? <Row label="Ülke" value={request.country} /> : null}
            {request.serviceTitle ? <Row label="Hizmet" value={request.serviceTitle} /> : null}
            <Row
              label="Durum"
              value={
                <span
                  className={cn(
                    "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                    request.status === "new" && "bg-amber-100 text-amber-800",
                    request.status === "confirmed" && "bg-panel-100 text-panel-800",
                    request.status === "cancelled" && "bg-slate-100 text-slate-600",
                  )}
                >
                  {statusLabels[request.status]}
                </span>
              }
            />
            <Row
              label="Kaynak"
              value={
                request.source === "phone"
                  ? "Telefon"
                  : request.source === "walk-in"
                    ? "Yüz yüze"
                    : request.source === "referral"
                      ? "Referans"
                      : "Web"
              }
            />
          </dl>

          <PanelContactActions
            phone={request.phone}
            email={request.email}
            name={request.name}
            request={request}
            size="md"
          />

          <div className="rounded-xl border border-panel-border bg-panel-50/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-panel-muted">
              Doktor & operasyon
            </p>
            <div className="mt-3 space-y-3">
              <div className="flex flex-col gap-2 sm:flex-row">
                <select
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  disabled={pending}
                  className="panel-input min-w-0 flex-1"
                >
                  <option value="">Doktor atanmadı</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>
                {!showClinicalForm ? (
                  <button
                    type="button"
                    onClick={onAssign}
                    disabled={pending}
                    className="shrink-0 cursor-pointer rounded-xl bg-panel-600 px-4 py-2 text-sm font-medium text-white hover:bg-panel-700 disabled:opacity-60"
                  >
                    {pending ? "…" : "Ata"}
                  </button>
                ) : null}
              </div>

              {showClinicalForm ? (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Geliş saati">
                      <input
                        type="time"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="panel-input w-full"
                      />
                    </Field>
                    <Field label="Bakım aşaması">
                      <select
                        value={carePhase}
                        onChange={(e) => setCarePhase(e.target.value as CarePhase)}
                        className="panel-input w-full"
                      >
                        {carePhases.map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <Field label="Alerji / uyarı">
                    <input
                      value={allergies}
                      onChange={(e) => setAllergies(e.target.value)}
                      className="panel-input w-full"
                      placeholder="Lateks, penisilin…"
                    />
                  </Field>
                  <Field label="Operasyon gerekçesi">
                    <input
                      value={operationReason}
                      onChange={(e) => setOperationReason(e.target.value)}
                      className="panel-input w-full"
                    />
                  </Field>
                  <Field label="Klinik sonuç">
                    <input
                      value={clinicalOutcome}
                      onChange={(e) => setClinicalOutcome(e.target.value)}
                      className="panel-input w-full"
                      placeholder="Başarılı, kontrol gerekli…"
                    />
                  </Field>
                  <Field label="Klinik not">
                    <textarea
                      value={clinicalNotes}
                      onChange={(e) => setClinicalNotes(e.target.value)}
                      rows={3}
                      className="panel-input w-full"
                    />
                  </Field>

                  <div className="rounded-xl border border-violet-200/80 bg-violet-50/50 p-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-violet-800">
                      Memnuniyet
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <Field label="Memnuniyet puanı (1–5)">
                        <select
                          value={patientSatisfaction}
                          onChange={(e) => setPatientSatisfaction(e.target.value)}
                          className="panel-input w-full"
                        >
                          <option value="">Seçilmedi</option>
                          {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={String(n)}>
                              {n} — {n >= 4 ? "İyi" : n >= 3 ? "Orta" : "Düşük"}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <div className="sm:col-span-2">
                        <Field label="Hasta geri bildirimi">
                          <textarea
                            value={patientFeedback}
                            onChange={(e) => setPatientFeedback(e.target.value)}
                            rows={2}
                            className="panel-input w-full"
                            placeholder="Google yorumu, takip araması notu…"
                          />
                        </Field>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                      Finans
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <Field label="Verilen fiyat (hasta)">
                        <input
                          type="number"
                          step="0.01"
                          value={quotedPrice}
                          onChange={(e) => setQuotedPrice(e.target.value)}
                          className="panel-input w-full"
                        />
                      </Field>
                      <Field label="Doktora ödenecek">
                        <input
                          type="number"
                          step="0.01"
                          value={doctorPayout}
                          onChange={(e) => setDoctorPayout(e.target.value)}
                          className="panel-input w-full"
                        />
                      </Field>
                      <Field label="Diğer giderler">
                        <input
                          type="number"
                          step="0.01"
                          value={otherCosts}
                          onChange={(e) => setOtherCosts(e.target.value)}
                          className="panel-input w-full"
                        />
                      </Field>
                      <Field label="Para birimi">
                        <select
                          value={currency}
                          onChange={(e) =>
                            setCurrency(e.target.value as "eur" | "usd" | "try" | "all")
                          }
                          className="panel-input w-full"
                        >
                          <option value="eur">EUR</option>
                          <option value="usd">USD</option>
                          <option value="try">TRY</option>
                          <option value="all">ALL</option>
                        </select>
                      </Field>
                      <Field label="Ödeme durumu">
                        <select
                          value={paymentStatus}
                          onChange={(e) =>
                            setPaymentStatus(e.target.value as "unpaid" | "partial" | "paid")
                          }
                          className="panel-input w-full"
                        >
                          <option value="unpaid">Ödenmedi</option>
                          <option value="partial">Kısmi</option>
                          <option value="paid">Ödendi</option>
                        </select>
                      </Field>
                    </div>
                    {netRevenue != null ? (
                      <p className="mt-3 text-sm font-semibold text-emerald-800">
                        Net klinik geliri: {formatMoney(netRevenue, currency)}
                      </p>
                    ) : null}
                  </div>

                  <div className="rounded-xl border border-violet-200/80 bg-violet-50/40 p-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-violet-800">
                      Lead / CRM
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <Field label="Aşama">
                        <select
                          value={leadStage}
                          onChange={(e) =>
                            setLeadStage(
                              e.target.value as typeof leadStage,
                            )
                          }
                          className="panel-input w-full"
                        >
                          {Object.entries(leadStageLabels).map(([value, label]) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Öncelik">
                        <select
                          value={leadPriority}
                          onChange={(e) =>
                            setLeadPriority(e.target.value as typeof leadPriority)
                          }
                          className="panel-input w-full"
                        >
                          <option value="low">Düşük</option>
                          <option value="normal">Normal</option>
                          <option value="high">Yüksek</option>
                        </select>
                      </Field>
                      <Field label="Takip tarihi">
                        <input
                          type="date"
                          value={followUpDate}
                          onChange={(e) => setFollowUpDate(e.target.value)}
                          className="panel-input w-full"
                        />
                      </Field>
                    </div>
                    <Field label="CRM notu">
                      <textarea
                        value={crmNotes}
                        onChange={(e) => setCrmNotes(e.target.value)}
                        rows={2}
                        className="panel-input w-full"
                      />
                    </Field>
                  </div>
                </>
              ) : null}
            </div>
            {message ? <p className="mt-2 text-xs text-panel-600">{message}</p> : null}
          </div>
        </div>
      ) : null}
    </PanelDrawer>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
      <dt className="text-xs font-medium text-panel-muted">{label}</dt>
      <dd className="font-medium text-panel-ink">{value}</dd>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-semibold text-panel-ink">{label}</label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
