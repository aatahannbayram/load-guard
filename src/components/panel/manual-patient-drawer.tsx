"use client";

import { useState, useTransition } from "react";
import { UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { createManualPatient } from "@/actions/panel-requests";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import { PanelDrawer } from "@/components/panel/panel-drawer";

type ManualPatientDrawerProps = {
  open: boolean;
  onClose: () => void;
  services: PanelFormOption[];
  doctors: PanelFormOption[];
};

export function ManualPatientDrawer({
  open,
  onClose,
  services,
  doctors,
}: ManualPatientDrawerProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [patientType, setPatientType] = useState<"appointment" | "health-tourism">("appointment");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await createManualPatient({
        patientType: (form.get("patientType") as "appointment" | "health-tourism") || patientType,
        firstName: String(form.get("firstName") ?? ""),
        lastName: String(form.get("lastName") ?? ""),
        phone: String(form.get("phone") ?? ""),
        email: String(form.get("email") ?? ""),
        country: String(form.get("country") ?? ""),
        serviceId: form.get("serviceId") ? Number(form.get("serviceId")) : undefined,
        assignedDoctorId: form.get("assignedDoctorId")
          ? Number(form.get("assignedDoctorId"))
          : undefined,
        preferredDate: String(form.get("preferredDate") ?? ""),
        source: (form.get("source") as "phone" | "walk-in") || "walk-in",
        carePhase:
          (form.get("carePhase") as
            | "intake"
            | "pre-op"
            | "operation"
            | "post-op"
            | "follow-up"
            | "completed") || "intake",
        operationReason: String(form.get("operationReason") ?? ""),
        allergies: String(form.get("allergies") ?? ""),
        clinicalNotes: String(form.get("clinicalNotes") ?? ""),
        quotedPrice: form.get("quotedPrice") ? Number(form.get("quotedPrice")) : undefined,
        doctorPayout: form.get("doctorPayout") ? Number(form.get("doctorPayout")) : undefined,
      });
      setMessage(result.message ?? (result.ok ? "Kaydedildi" : "Hata"));
      if (result.ok) {
        router.refresh();
        setTimeout(onClose, 700);
      }
    });
  };

  return (
    <PanelDrawer
      open={open}
      onClose={onClose}
      title="Yeni hasta ekle"
      subtitle="Manuel kayıt, hasta listesi, operasyon ve gelir ile senkron"
      footer={
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            form="manual-patient-form"
            disabled={pending}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-panel-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-panel-700 disabled:opacity-60"
          >
            <UserPlus className="size-4" />
            {pending ? "Kaydediliyor…" : "Hasta kaydet"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-panel-border px-4 py-2.5 text-sm font-medium hover:bg-panel-50"
          >
            İptal
          </button>
        </div>
      }
    >
      <form id="manual-patient-form" onSubmit={onSubmit} className="space-y-4">
        <div className="flex gap-2 rounded-xl border border-panel-border bg-panel-50 p-1">
          {(
            [
              ["appointment", "Yerel hasta"],
              ["health-tourism", "Sağlık turizmi"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setPatientType(value)}
              className={
                patientType === value
                  ? "flex-1 cursor-pointer rounded-lg bg-white px-3 py-2 text-xs font-semibold text-panel-800 shadow-sm"
                  : "flex-1 cursor-pointer rounded-lg px-3 py-2 text-xs font-medium text-panel-muted hover:text-panel-ink"
              }
            >
              {label}
            </button>
          ))}
        </div>
        <input type="hidden" name="patientType" value={patientType} />

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Ad *">
            <input name="firstName" required className="panel-input w-full" />
          </Field>
          <Field label="Soyad *">
            <input name="lastName" required className="panel-input w-full" />
          </Field>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Telefon *">
            <input name="phone" type="tel" required className="panel-input w-full" />
          </Field>
          <Field label="E-posta">
            <input name="email" type="email" className="panel-input w-full" />
          </Field>
        </div>

        {patientType === "health-tourism" ? (
          <Field label="Ülke *">
            <input name="country" required className="panel-input w-full" placeholder="Almanya, Türkiye…" />
          </Field>
        ) : (
          <input type="hidden" name="country" value="" />
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Hizmet">
            <select name="serviceId" className="panel-input w-full">
              <option value="">Seçilmedi</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Doktor">
            <select name="assignedDoctorId" className="panel-input w-full">
              <option value="">Atanmadı</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Tercih / randevu tarihi">
            <input
              name="preferredDate"
              type="date"
              className="panel-input w-full"
              defaultValue={new Date().toISOString().slice(0, 10)}
            />
          </Field>
          <Field label="Kaynak">
            <select name="source" className="panel-input w-full" defaultValue="walk-in">
              <option value="walk-in">Yüz yüze</option>
              <option value="phone">Telefon</option>
            </select>
          </Field>
        </div>

        <Field label="Klinik aşama">
          <select name="carePhase" className="panel-input w-full" defaultValue="intake">
            <option value="intake">Kayıt / muayene</option>
            <option value="pre-op">Pre-op</option>
            <option value="operation">Operasyon</option>
            <option value="post-op">Post-op</option>
            <option value="follow-up">Takip</option>
            <option value="completed">Tamamlandı</option>
          </select>
        </Field>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Verilen fiyat (€)">
            <input name="quotedPrice" type="number" step="0.01" className="panel-input w-full" />
          </Field>
          <Field label="Doktor hakediş (€)">
            <input name="doctorPayout" type="number" step="0.01" className="panel-input w-full" />
          </Field>
        </div>

        <Field label="Operasyon / şikayet">
          <input name="operationReason" className="panel-input w-full" />
        </Field>
        <Field label="Alerji">
          <input name="allergies" className="panel-input w-full" />
        </Field>
        <Field label="Klinik not">
          <textarea name="clinicalNotes" rows={2} className="panel-input w-full" />
        </Field>

        {message ? (
          <p
            className={
              resultOk(message)
                ? "text-sm text-emerald-700"
                : "text-sm text-rose-700"
            }
          >
            {message}
          </p>
        ) : null}
      </form>
    </PanelDrawer>
  );
}

function resultOk(message: string) {
  return (
    message.includes("eklendi") ||
    message.includes("Kaydedildi") ||
    message.includes("kaydedildi")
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
