"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Sparkles, Stethoscope, TrendingUp } from "lucide-react";
import type { DashboardInsights } from "@/lib/panel/dashboard";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import { PanelDoctorAvatar } from "@/components/panel/panel-doctor-avatar";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

export function PanelInsightsColumn({
  insights,
  doctors = [],
}: {
  insights: DashboardInsights;
  doctors?: PanelFormOption[];
}) {
  const { fadeIn, item, container } = usePanelMotion();

  return (
    <motion.aside {...fadeIn} className="flex flex-col gap-4 lg:gap-5">
      <div className="panel-card p-4 sm:p-5">
        <h3 className="text-base font-semibold text-panel-ink">En çok talep edilen hizmetler</h3>
        <motion.ul
          variants={container}
          initial="hidden"
          animate="show"
          className="mt-4 space-y-3"
        >
          {insights.topServices.length === 0 ? (
            <li className="text-sm text-panel-muted">Henüz hizmet verisi yok.</li>
          ) : (
            insights.topServices.map((service, index) => (
              <motion.li
                key={service.id}
                variants={item}
                className="flex items-center gap-3 rounded-xl border border-panel-border/80 bg-panel-50/50 px-3 py-2"
              >
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-panel-600 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-panel-ink">{service.title}</p>
                  <p className="text-xs text-panel-muted">{service.count} talep</p>
                </div>
                <Stethoscope className="size-4 shrink-0 text-panel-400" aria-hidden />
              </motion.li>
            ))
          )}
        </motion.ul>
      </div>

      <div className="panel-card p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-panel-ink">Onay oranı</h3>
          <span className="text-lg font-bold tabular-nums text-panel-600">
            {insights.approvalRate}%
          </span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-panel-100">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${insights.approvalRate}%` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-gradient-to-r from-panel-600 to-panel-400"
          />
        </div>
        <p className="mt-2 text-xs text-panel-muted">
          {insights.pendingCount} onay bekliyor · {insights.phoneBookings} telefon kaydı
        </p>
      </div>

      {doctors.length > 0 ? (
        <div className="panel-card p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <Link
              href="/panel/doctors"
              className="text-base font-semibold text-panel-ink transition-colors hover:text-panel-700"
            >
              Ekibimiz
            </Link>
            <Link
              href="/panel/doctors"
              className="text-xs font-medium text-panel-600 hover:text-panel-800"
            >
              Tümü
            </Link>
          </div>
          <ul className="space-y-2">
            {doctors.slice(0, 4).map((doc) => (
              <li key={doc.id}>
                <Link
                  href="/panel/doctors"
                  className="flex items-center gap-3 rounded-xl border border-panel-border/60 px-3 py-2.5 transition-colors hover:border-panel-300 hover:bg-panel-50/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-panel-600/30"
                >
                  <PanelDoctorAvatar name={doc.label} photoUrl={doc.photoUrl} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-panel-ink">{doc.label}</p>
                    <p className="text-xs text-emerald-600">Müsait</p>
                  </div>
                  <ChevronRight className="size-4 text-panel-muted" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="panel-card border-panel-200 bg-gradient-to-br from-panel-50 to-white p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-panel-600 text-white">
            <TrendingUp className="size-4" aria-hidden />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-panel-600">
              Operasyon durumu
            </p>
            <p className="mt-1 text-sm leading-relaxed text-panel-ink">{insights.announcement}</p>
          </div>
        </div>
      </div>

      <div className="panel-card p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="size-4 text-violet-500" aria-hidden />
          <h3 className="text-base font-semibold text-panel-ink">AI önerileri</h3>
        </div>
        <ul className="space-y-2">
          {insights.aiSuggestions.map((tip) => (
            <li key={tip} className="text-xs leading-relaxed text-panel-muted">
              · {tip}
            </li>
          ))}
        </ul>
        <Link
          href="/panel/ai"
          className={cn(
            "mt-4 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-panel-600 hover:text-panel-800",
          )}
        >
          AI araçlarını aç →
        </Link>
      </div>
    </motion.aside>
  );
}
