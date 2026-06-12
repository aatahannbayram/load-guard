"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, ExternalLink, Phone } from "lucide-react";
import { assignDoctorToRequest } from "@/actions/panel-requests";
import type { RecentRequest } from "@/lib/panel/dashboard";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import { RequestDetailDrawer } from "@/components/panel/request-detail-drawer";
import { PanelContactActions } from "@/components/panel/panel-contact-actions";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

const statusStyles: Record<RecentRequest["status"], string> = {
  new: "bg-amber-100 text-amber-800",
  confirmed: "bg-panel-100 text-panel-800",
  cancelled: "bg-slate-100 text-slate-600",
};

const statusLabels: Record<RecentRequest["status"], string> = {
  new: "Yeni",
  confirmed: "Onaylandı",
  cancelled: "İptal",
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("tr-TR", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatPreferred(value: string) {
  return new Date(value).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function adminHref(request: RecentRequest) {
  const slug =
    request.type === "health-tourism" ? "health-tourism-requests" : "appointments";
  return `/admin/collections/${slug}/${request.collectionId}`;
}

function typeLabel(type: RecentRequest["type"]) {
  return type === "health-tourism" ? "Sağlık turizmi" : "Randevu";
}

function collectionSlug(type: RecentRequest["type"]) {
  return type === "health-tourism" ? "health-tourism-requests" : "appointments";
}

export function RecentRequestsTable({
  requests,
  doctors = [],
}: {
  requests: RecentRequest[];
  doctors?: PanelFormOption[];
}) {
  const { reduced } = usePanelMotion();
  const [selected, setSelected] = useState<RecentRequest | null>(null);

  if (!requests.length) {
    return (
      <div className="panel-card border-dashed px-6 py-12 text-center">
        <p className="text-lg font-semibold text-panel-ink">Henüz talep yok</p>
        <p className="mt-2 text-sm text-panel-muted">
          Yeni form gönderimleri burada listelenecek.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Mobile: card list */}
      <div className="space-y-3 md:hidden">
        {requests.map((request) => (
          <motion.button
            key={request.id}
            type="button"
            onClick={() => setSelected(request)}
            whileTap={reduced ? undefined : { scale: 0.99 }}
            className="panel-card w-full cursor-pointer p-4 text-left transition-shadow hover:shadow-panel-lg"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-semibold text-panel-ink">{request.name}</p>
                <p className="text-xs text-panel-muted">{request.phone}</p>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                  statusStyles[request.status],
                )}
              >
                {statusLabels[request.status]}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-panel-muted">
              <span>{typeLabel(request.type)}</span>
              {request.source === "phone" ? (
                <span className="inline-flex items-center gap-0.5 text-panel-600">
                  <Phone className="size-3" /> Telefon
                </span>
              ) : null}
            </div>
            <div className="mt-3" onClick={(e) => e.stopPropagation()}>
              <PanelContactActions
                phone={request.phone}
                email={request.email}
                name={request.name}
                request={request}
                size="sm"
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-panel-muted">
              <span>{formatDate(request.createdAt)}</span>
              <ChevronRight className="size-4 text-panel-400" />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="panel-card hidden overflow-x-auto md:block">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-panel-border bg-panel-50/80 text-xs text-panel-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Ad</th>
              <th className="px-4 py-3 font-semibold">Tip</th>
              <th className="px-4 py-3 font-semibold">Tarih</th>
              <th className="px-4 py-3 font-semibold">Tercih</th>
              <th className="px-4 py-3 font-semibold">Durum</th>
              <th className="px-4 py-3 font-semibold">Doktor</th>
              <th className="px-4 py-3 font-semibold" />
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <RequestRow
                key={request.id}
                request={request}
                doctors={doctors}
                reduced={reduced}
                onSelect={() => setSelected(request)}
              />
            ))}
          </tbody>
        </table>
      </div>

      <RequestDetailDrawer
        request={selected}
        doctors={doctors}
        onClose={() => setSelected(null)}
        showClinicalForm
      />
    </>
  );
}

function RequestRow({
  request,
  doctors,
  reduced,
  onSelect,
}: {
  request: RecentRequest;
  doctors: PanelFormOption[];
  reduced: boolean;
  onSelect: () => void;
}) {
  const [pending, startTransition] = useTransition();

  const onAssign = (doctorId: string) => {
    startTransition(async () => {
      await assignDoctorToRequest({
        collection: collectionSlug(request.type),
        id: request.collectionId,
        doctorId: doctorId ? Number(doctorId) : null,
      });
    });
  };

  return (
    <motion.tr
      layout
      whileHover={reduced ? undefined : { backgroundColor: "rgba(239, 246, 255, 0.6)" }}
      transition={{ duration: 0.2 }}
      className="cursor-pointer border-b border-panel-border/80 last:border-0"
      onClick={onSelect}
    >
      <td className="px-4 py-3">
        <p className="font-medium text-panel-ink">{request.name}</p>
        <p className="text-xs text-panel-muted">{request.phone}</p>
        {request.source === "phone" ? (
          <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-panel-50 px-2 py-0.5 text-[10px] font-medium text-panel-700">
            <Phone className="size-3" /> Telefon
          </span>
        ) : null}
      </td>
      <td className="px-4 py-3 text-panel-muted">{typeLabel(request.type)}</td>
      <td className="px-4 py-3 text-panel-muted">{formatDate(request.createdAt)}</td>
      <td className="px-4 py-3 text-panel-muted">
        {request.preferredDate ? formatPreferred(request.preferredDate) : "-"}
      </td>
      <td className="px-4 py-3">
        <span
          className={cn(
            "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
            statusStyles[request.status],
          )}
        >
          {statusLabels[request.status]}
        </span>
      </td>
      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
        {doctors.length > 0 ? (
          <select
            defaultValue={request.assignedDoctorId ?? ""}
            disabled={pending}
            onChange={(e) => onAssign(e.target.value)}
            className="max-w-[9rem] cursor-pointer rounded-lg border border-panel-border bg-panel-surface px-2 py-1 text-xs"
          >
            <option value="">Atanmadı</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
        ) : (
          <span className="text-xs text-panel-muted">{request.doctorName ?? "-"}</span>
        )}
      </td>
      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
        <Link
          href={adminHref(request)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-panel-600 hover:bg-panel-50"
        >
          <ExternalLink className="size-3.5" />
          CMS
        </Link>
      </td>
    </motion.tr>
  );
}
