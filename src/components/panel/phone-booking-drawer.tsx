"use client";

import { useState, useTransition } from "react";
import { CalendarPlus, Phone } from "lucide-react";
import { createPhoneAppointment } from "@/actions/panel-requests";
import type { CarePhase } from "@/lib/panel/dashboard";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import { PanelDrawer } from "@/components/panel/panel-drawer";
import { cn } from "@/lib/utils";

const carePhases: { value: CarePhase; label: string }[] = [
  { value: "intake", label: "Kayıt & triyaj" },
  { value: "pre-op", label: "Pre-op hazırlık" },
  { value: "operation", label: "Operasyon" },
  { value: "post-op", label: "Taburcu öncesi" },
  { value: "follow-up", label: "Kontrol" },
  { value: "completed", label: "Tamamlandı" },
];

type PhoneBookingDrawerProps = {
  open: boolean;
  onClose: () => void;
  preferredDate: string;
  doctors: PanelFormOption[];
  services: PanelFormOption[];
};

export function PhoneBookingDrawer({
  open,
  onClose,
  preferredDate,
  doctors,
  services,
}: PhoneBookingDrawerProps) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await createPhoneAppointment({
        firstName: String(form.get("firstName") ?? ""),
        lastName: String(form.get("lastName") ?? ""),
        phone: String(form.get("phone") ?? ""),
        email: String(form.get("email") ?? ""),
        serviceId: form.get("serviceId") ? Number(form.get("serviceId")) : undefined,
        preferredDate,
        assignedDoctorId: form.get("assignedDoctorId")
          ? Number(form.get("assignedDoctorId"))
          : undefined,
        panelNotes: String(form.get("panelNotes") ?? ""),
        scheduledTime: String(form.get("scheduledTime") ?? ""),
        operationReason: String(form.get("operationReason") ?? ""),
        allergies: String(form.get("allergies") ?? ""),
        carePhase: (form.get("carePhase") as CarePhase) || "intake",
        status: form.get("status") === "new" ? "new" : "confirmed",
      });
      setMessage(result.message ?? (result.ok ? "Kaydedildi" : "Hata"));
      if (result.ok) setTimeout(onClose, 700);
    });
  };

  const dateLabel = new Date(`${preferredDate}T12:00:00`).toLocaleDateString("tr-TR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <PanelDrawer
      open={open}
      onClose={onClose}
      title="Randevu ekle"
      subtitle={dateLabel}
      footer={
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            form="phone-booking-form"
            disabled={pending}
            className="cursor-pointer rounded-xl bg-panel-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-panel-700 disabled:opacity-60"
          >
            {pending ? "Kaydediliyor…" : "Randevuyu kaydet"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-panel-border px-5 py-2.5 text-sm font-medium text-panel-ink hover:bg-panel-100"
          >
            İptal
          </button>
        </div>
      }
    >
      <form id="phone-booking-form" onSubmit={onSubmit} className="space-y-4">
        <div className="rounded-xl border border-panel-200 bg-panel-50 p-3">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-panel-700">
            <Phone className="size-3.5" aria-hidden />
            Hasta bilgileri
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Ad *" name="firstName" required />
          <Field label="Soyad *" name="lastName" required />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Telefon *" name="phone" required />
          <Field label="E-posta" name="email" type="email" />
        </div>
        <Field label="Alerji / önemli uyarı" name="allergies" placeholder="Penisilin, lateks…" />

        <div className="rounded-xl border border-panel-200 bg-panel-50 p-3">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-panel-700">
            <CalendarPlus className="size-3.5" aria-hidden />
            Operasyon & doktor
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Geliş saati" name="scheduledTime" type="time" />
          <SelectField label="Bakım aşaması" name="carePhase" options={carePhases} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <SelectField label="Hizmet / operasyon" name="serviceId" options={services} />
          <SelectField label="Doktor" name="assignedDoctorId" options={doctors} />
        </div>
        <Field
          label="Operasyon gerekçesi"
          name="operationReason"
          placeholder="Katarakt muayenesi, blefaroplasti…"
        />
        <div>
          <label className="text-xs font-semibold text-panel-ink" htmlFor="panelNotes">
            Not (iç)
          </label>
          <textarea
            id="panelNotes"
            name="panelNotes"
            rows={3}
            className="panel-input mt-1.5 w-full"
            placeholder="Telefon görüşmesi özeti…"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-panel-ink" htmlFor="status">
            Durum
          </label>
          <select id="status" name="status" defaultValue="confirmed" className="panel-input mt-1.5 w-full">
            <option value="confirmed">Onaylandı</option>
            <option value="new">Yeni / beklemede</option>
          </select>
        </div>
        {message ? (
          <p
            className={cn(
              "rounded-lg px-3 py-2 text-sm",
              message.toLowerCase().includes("kaydedildi")
                ? "bg-emerald-50 text-emerald-800"
                : "bg-panel-50 text-panel-ink",
            )}
          >
            {message}
          </p>
        ) : null}
      </form>
    </PanelDrawer>
  );
}

function Field({
  label,
  name,
  required,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs font-semibold text-panel-ink" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="panel-input mt-1.5 w-full"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: PanelFormOption[] | { value: string; label: string }[];
}) {
  return (
    <div>
      <label className="text-xs font-semibold text-panel-ink" htmlFor={name}>
        {label}
      </label>
      <select id={name} name={name} className="panel-input mt-1.5 w-full" defaultValue="">
        <option value="">Seçin…</option>
        {options.map((opt) => {
          const value = "id" in opt ? String(opt.id) : opt.value;
          const labelText = "id" in opt ? opt.label : opt.label;
          return (
            <option key={value} value={value}>
              {labelText}
            </option>
          );
        })}
      </select>
    </div>
  );
}
