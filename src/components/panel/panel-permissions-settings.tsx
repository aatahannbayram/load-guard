"use client";

import { useMemo, useState, useTransition } from "react";
import { ShieldCheck } from "lucide-react";
import {
  updateDoctorPanelPermissions,
  type DoctorPanelUser,
} from "@/actions/panel-permissions";
import {
  PANEL_PERMISSIONS,
  type AssignablePanelPermissionKey,
  type PanelPermissionKey,
} from "@/lib/panel/permissions";

const ASSIGNABLE = PANEL_PERMISSIONS.filter((p) => p.key !== "my-dashboard");

const PERMISSION_LABELS: Record<PanelPermissionKey, string> = {
  "my-dashboard": "Doktor panelim",
  appointments: "Randevular",
  operations: "Operasyonlar",
  patients: "Hasta listesi",
  requests: "Talepler",
  "health-tourism": "Sağlık turizmi",
  leads: "Lead CRM",
  booking: "Randevu merkezi",
  revenue: "Gelir",
};

type PanelPermissionsSettingsProps = {
  doctors: DoctorPanelUser[];
};

export function PanelPermissionsSettings({ doctors }: PanelPermissionsSettingsProps) {
  const [items, setItems] = useState(doctors);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const permissionRows = useMemo(() => ASSIGNABLE, []);

  function togglePermission(userId: number, key: PanelPermissionKey) {
    setItems((prev) =>
      prev.map((row) => {
        if (row.id !== userId) return row;
        const has = row.permissions.includes(key);
        const next = has
          ? row.permissions.filter((p) => p !== key && p !== "my-dashboard")
          : [...row.permissions.filter((p) => p !== "my-dashboard"), key];
        return { ...row, permissions: ["my-dashboard", ...next] as PanelPermissionKey[] };
      }),
    );
  }

  function saveUser(userId: number) {
    const row = items.find((d) => d.id === userId);
    if (!row) return;
    const payload = row.permissions.filter(
      (p): p is AssignablePanelPermissionKey => p !== "my-dashboard",
    );
    startTransition(async () => {
      const result = await updateDoctorPanelPermissions(userId, payload);
      setMessage(result.message ?? (result.ok ? "Kaydedildi." : "Hata oluştu."));
    });
  }

  return (
    <section className="rounded-card border border-cream-300/90 bg-cream-50/95 p-5 shadow-soft">
      <div className="mb-4 flex items-start gap-3">
        <div className="inline-flex size-10 items-center justify-center rounded-xl bg-violet-100/80 text-violet-800">
          <ShieldCheck className="size-4" aria-hidden />
        </div>
        <div>
          <h2 className="font-display text-lg font-medium text-ink-950">Doktor panel izinleri</h2>
          <p className="mt-1 text-sm text-ink-500">
            Doktorlar yalnızca atanan ekranları görür; veriler kendi vakalarına filtrelenir. Yeni
            ekran eklemek için{" "}
            <code className="rounded bg-cream-200/80 px-1 py-0.5 text-xs">
              src/lib/panel/permissions.ts
            </code>{" "}
            dosyasını güncelleyin.
          </p>
        </div>
      </div>

      {message ? (
        <p className="mb-4 rounded-lg bg-panel-50 px-3 py-2 text-sm text-panel-ink">{message}</p>
      ) : null}

      {items.length === 0 ? (
        <p className="text-sm text-ink-500">
          Henüz doktor rolünde panel kullanıcısı yok. Payload CMS → Kullanıcılar bölümünden doktor
          hesabı oluşturun ve profil bağlantısı ekleyin.
        </p>
      ) : (
        <div className="space-y-6">
          {permissionRows.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-cream-300/80">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-cream-100/80 text-xs uppercase tracking-wide text-ink-500">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Doktor</th>
                    {permissionRows.map((perm) => (
                      <th key={perm.key} className="px-2 py-2 text-center font-semibold">
                        {PERMISSION_LABELS[perm.key]}
                      </th>
                    ))}
                    <th className="px-3 py-2" />
                  </tr>
                </thead>
                <tbody>
                  {items.map((doctor) => (
                    <tr key={doctor.id} className="border-t border-cream-200/80">
                      <td className="px-3 py-3 align-top">
                        <p className="font-medium text-ink-900">{doctor.name}</p>
                        <p className="text-xs text-ink-500">{doctor.email}</p>
                        {doctor.linkedDoctorName ? (
                          <p className="text-xs text-ink-400">{doctor.linkedDoctorName}</p>
                        ) : (
                          <p className="text-xs text-amber-700">Profil bağlantısı eksik</p>
                        )}
                      </td>
                      {permissionRows.map((perm) => (
                        <td key={perm.key} className="px-2 py-3 text-center align-top">
                          <input
                            type="checkbox"
                            className="size-4 cursor-pointer rounded border-cream-400"
                            checked={doctor.permissions.includes(perm.key)}
                            onChange={() => togglePermission(doctor.id, perm.key)}
                            aria-label={`${doctor.name} — ${PERMISSION_LABELS[perm.key]}`}
                          />
                        </td>
                      ))}
                      <td className="px-3 py-3 align-top">
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => saveUser(doctor.id)}
                          className="cursor-pointer rounded-lg bg-primary-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-800 disabled:opacity-60"
                        >
                          Kaydet
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
