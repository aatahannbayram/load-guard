"use client";

import { useState, useTransition } from "react";
import { UserPlus } from "lucide-react";
import { createManualLead } from "@/actions/panel-requests";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import { PanelDrawer } from "@/components/panel/panel-drawer";

type ManualLeadDrawerProps = {
  open: boolean;
  onClose: () => void;
  services: PanelFormOption[];
};

export function ManualLeadDrawer({ open, onClose, services }: ManualLeadDrawerProps) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [leadType, setLeadType] = useState<"appointment" | "health-tourism">("appointment");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await createManualLead({
        leadType: (form.get("leadType") as "appointment" | "health-tourism") || leadType,
        firstName: String(form.get("firstName") ?? ""),
        lastName: String(form.get("lastName") ?? ""),
        phone: String(form.get("phone") ?? ""),
        email: String(form.get("email") ?? ""),
        country: String(form.get("country") ?? ""),
        serviceId: form.get("serviceId") ? Number(form.get("serviceId")) : undefined,
        preferredDate: String(form.get("preferredDate") ?? ""),
        source: (form.get("source") as "phone" | "walk-in" | "referral") || "phone",
        leadPriority: (form.get("leadPriority") as "low" | "normal" | "high") || "normal",
        quotedPrice: form.get("quotedPrice") ? Number(form.get("quotedPrice")) : undefined,
        crmNotes: String(form.get("crmNotes") ?? ""),
        message: String(form.get("message") ?? ""),
      });
      setMessage(result.message ?? (result.ok ? "Kaydedildi" : "Hata"));
      if (result.ok) setTimeout(onClose, 700);
    });
  };

  return (
    <PanelDrawer
      open={open}
      onClose={onClose}
      title="Yeni lead ekle"
      subtitle="Manuel kayıt, web formu dışında gelen talepler"
      footer={
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            form="manual-lead-form"
            disabled={pending}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-panel-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-panel-700 disabled:opacity-60"
          >
            <UserPlus className="size-4" />
            {pending ? "Kaydediliyor…" : "Lead kaydet"}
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
      <form id="manual-lead-form" onSubmit={onSubmit} className="space-y-4">
        <div className="flex gap-2 rounded-xl border border-panel-border bg-panel-50 p-1">
          {(
            [
              ["appointment", "Randevu lead"],
              ["health-tourism", "Sağlık turizmi"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setLeadType(value)}
              className={
                leadType === value
                  ? "flex-1 cursor-pointer rounded-lg bg-white px-3 py-2 text-xs font-semibold text-panel-800 shadow-sm"
                  : "flex-1 cursor-pointer rounded-lg px-3 py-2 text-xs font-medium text-panel-muted hover:text-panel-ink"
              }
            >
              {label}
            </button>
          ))}
        </div>
        <input type="hidden" name="leadType" value={leadType} />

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

        {leadType === "health-tourism" ? (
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
          <Field label="Tercih tarihi">
            <input name="preferredDate" type="date" className="panel-input w-full" />
          </Field>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Kaynak">
            <select name="source" className="panel-input w-full">
              <option value="phone">Telefon</option>
              <option value="walk-in">Yüz yüze</option>
              <option value="referral">Referans</option>
            </select>
          </Field>
          <Field label="Öncelik">
            <select name="leadPriority" className="panel-input w-full">
              <option value="normal">Normal</option>
              <option value="high">Yüksek</option>
              <option value="low">Düşük</option>
            </select>
          </Field>
          <Field label="Teklif (€)">
            <input name="quotedPrice" type="number" step="0.01" className="panel-input w-full" />
          </Field>
        </div>

        <Field label="Not / mesaj">
          <textarea name="message" rows={2} className="panel-input w-full" />
        </Field>
        <Field label="CRM notu">
          <textarea
            name="crmNotes"
            rows={2}
            className="panel-input w-full"
            placeholder="İlk görüşme notları…"
          />
        </Field>

        {message ? (
          <p className={message.includes("başarı") || message.includes("eklendi") || message.includes("Kaydedildi") ? "text-sm text-emerald-700" : "text-sm text-rose-700"}>
            {message}
          </p>
        ) : null}
      </form>
    </PanelDrawer>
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
