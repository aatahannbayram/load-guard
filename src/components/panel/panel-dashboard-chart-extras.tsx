"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  Clock3,
  Globe2,
  Phone,
  UserRound,
  Webhook,
} from "lucide-react";
import type { DashboardData } from "@/lib/panel/dashboard";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

type PanelDashboardChartExtrasProps = {
  metrics: DashboardData["metrics"];
  insights: DashboardData["insights"];
  recentRequests: DashboardData["recentRequests"];
  todayAppointments?: number;
};

const statusLabels: Record<string, string> = {
  new: "Yeni",
  confirmed: "Onaylı",
  cancelled: "İptal",
  completed: "Tamamlandı",
};

function formatRelativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diff / 3_600_000);
  if (hours < 1) return "Az önce";
  if (hours < 24) return `${hours} sa önce`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Dün";
  return `${days} gün önce`;
}

export function PanelDashboardChartExtras({
  metrics,
  insights,
  recentRequests,
  todayAppointments = 0,
}: PanelDashboardChartExtrasProps) {
  const { fadeIn, item, container } = usePanelMotion();

  const totalChannel = Math.max(
    insights.phoneBookings + (metrics.totalRequests.value - insights.phoneBookings),
    1,
  );
  const webShare = Math.round(
    ((metrics.totalRequests.value - insights.phoneBookings) / totalChannel) * 100,
  );
  const phoneShare = 100 - webShare;

  const pipeline = [
    {
      label: "Onay bekleyen",
      value: metrics.pendingApproval.value,
      color: "bg-amber-500",
      href: "/panel/requests?status=new",
    },
    {
      label: "Onaylı",
      value: metrics.confirmed.value,
      color: "bg-emerald-500",
      href: "/panel/appointments",
    },
    {
      label: "Sağlık turizmi",
      value: metrics.healthTourism.value,
      color: "bg-violet-500",
      href: "/panel/health-tourism",
    },
  ];

  const maxPipeline = Math.max(...pipeline.map((p) => p.value), 1);

  return (
    <motion.div {...fadeIn} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="panel-card flex flex-col justify-between p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <span className="inline-flex size-9 items-center justify-center rounded-xl bg-panel-100 text-panel-700">
              <CalendarCheck className="size-4" aria-hidden />
            </span>
            <span className="text-2xl font-bold tabular-nums text-panel-ink">
              {todayAppointments}
            </span>
          </div>
          <div className="mt-3">
            <p className="text-sm font-semibold text-panel-ink">Bugünkü randevular</p>
            <p className="mt-0.5 text-xs text-panel-muted">Takvimde planlanan görüşmeler</p>
          </div>
        </div>

        <div className="panel-card flex flex-col justify-between p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <span className="inline-flex size-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <Globe2 className="size-4" aria-hidden />
            </span>
            <span className="text-2xl font-bold tabular-nums text-panel-ink">
              {metrics.healthTourism.value}
            </span>
          </div>
          <div className="mt-3">
            <p className="text-sm font-semibold text-panel-ink">Sağlık turizmi</p>
            <p className="mt-0.5 text-xs text-panel-muted">Aktif dönem talepleri</p>
          </div>
        </div>

        <div className="panel-card flex flex-col justify-between p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <span className="inline-flex size-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <Clock3 className="size-4" aria-hidden />
            </span>
            <span className="text-2xl font-bold tabular-nums text-panel-ink">
              {metrics.pendingApproval.value}
            </span>
          </div>
          <div className="mt-3">
            <p className="text-sm font-semibold text-panel-ink">Onay bekleyen</p>
            <p className="mt-0.5 text-xs text-panel-muted">Resepsiyon önceliği</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="panel-card p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-panel-ink">Talep hattı</h3>
          <Link
            href="/panel/requests"
            className="text-xs font-semibold text-panel-600 hover:text-panel-800"
          >
            Tümü →
          </Link>
        </div>
        <ul className="mt-4 space-y-3">
          {pipeline.map((row) => (
            <li key={row.label}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-medium text-panel-ink">{row.label}</span>
                <Link href={row.href} className="tabular-nums font-semibold text-panel-600">
                  {row.value}
                </Link>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-panel-100">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(row.value / maxPipeline) * 100}%` }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={cn("h-full rounded-full", row.color)}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="panel-card p-4 sm:p-5">
        <h3 className="text-sm font-semibold text-panel-ink">Kaynak dağılımı</h3>
        <p className="mt-0.5 text-xs text-panel-muted">Web formu vs telefon kaydı</p>
        <div className="mt-4 space-y-3">
          <div className="flex items-center gap-3 rounded-xl border border-panel-border/70 bg-panel-50/60 px-3 py-2.5">
            <Webhook className="size-4 shrink-0 text-panel-600" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-panel-ink">Web / form</p>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-panel-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-panel-600 to-panel-400"
                  style={{ width: `${webShare}%` }}
                />
              </div>
            </div>
            <span className="text-sm font-bold tabular-nums text-panel-600">{webShare}%</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-panel-border/70 bg-panel-50/60 px-3 py-2.5">
            <Phone className="size-4 shrink-0 text-accent-600" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-panel-ink">Telefon</p>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-panel-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent-600 to-accent-400"
                  style={{ width: `${phoneShare}%` }}
                />
              </div>
            </div>
            <span className="text-sm font-bold tabular-nums text-accent-600">{phoneShare}%</span>
          </div>
        </div>
        <p className="mt-3 text-xs text-panel-muted">
          Ort. yanıt:{" "}
          <span className="font-semibold text-panel-ink">
            {metrics.avgResponseHours.value} {metrics.avgResponseHours.suffix}
          </span>
        </p>
      </div>
      </div>

      <div className="panel-card p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-panel-ink">Son aktivite</h3>
            <p className="text-xs text-panel-muted">En güncel talep ve randevu hareketleri</p>
          </div>
          <Link
            href="/panel/leads"
            className="inline-flex items-center gap-1 text-xs font-semibold text-panel-600 hover:text-panel-800"
          >
            Lead merkezi
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>

        {recentRequests.length === 0 ? (
          <p className="rounded-xl border border-dashed border-panel-border px-4 py-8 text-center text-sm text-panel-muted">
            Bu dönem için aktivite yok.
          </p>
        ) : (
          <motion.ul
            variants={container}
            initial="hidden"
            animate="show"
            className="divide-y divide-panel-border/70"
          >
            {recentRequests.slice(0, 5).map((request) => (
              <motion.li key={`${request.type}-${request.id}`} variants={item}>
                <Link
                  href={
                    request.type === "health-tourism"
                      ? "/panel/health-tourism"
                      : "/panel/appointments"
                  }
                  className="flex items-center gap-3 py-3 transition-colors hover:bg-panel-50/80 -mx-2 px-2 rounded-lg"
                >
                  <span
                    className={cn(
                      "inline-flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white",
                      request.type === "health-tourism"
                        ? "bg-gradient-to-br from-violet-500 to-violet-700"
                        : "bg-gradient-to-br from-panel-500 to-panel-700",
                    )}
                  >
                    {request.type === "health-tourism" ? (
                      <Globe2 className="size-4" aria-hidden />
                    ) : (
                      <UserRound className="size-4" aria-hidden />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-panel-ink">{request.name}</p>
                    <p className="truncate text-xs text-panel-muted">
                      {request.type === "health-tourism" ? "Sağlık turizmi" : "Randevu"}
                      {request.serviceTitle ? ` · ${request.serviceTitle}` : ""}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-panel-muted">
                      {statusLabels[request.status] ?? request.status}
                    </p>
                    <p className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-panel-muted">
                      <Clock3 className="size-3" aria-hidden />
                      {formatRelativeTime(request.createdAt)}
                    </p>
                  </div>
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>
    </motion.div>
  );
}
