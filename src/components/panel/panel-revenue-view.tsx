"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Banknote, Receipt } from "lucide-react";
import { PanelTopBar } from "@/components/panel/panel-top-bar";
import { PanelRevenueSection } from "@/components/panel/panel-revenue-section";
import { PanelLeadGrowth } from "@/components/panel/panel-lead-growth";
import { RequestDetailDrawer } from "@/components/panel/request-detail-drawer";
import type { PatientRow } from "@/lib/panel/patients";
import type { FinanceSummary } from "@/lib/panel/finance";
import { formatMoney } from "@/lib/panel/finance";
import type { LeadGrowthStats } from "@/lib/panel/lead-analytics";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import type { PanelPeriod } from "@/lib/panel/filters";
import type { RecentRequest } from "@/lib/panel/dashboard";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

const paymentLabels = {
  unpaid: "Bekliyor",
  partial: "Kısmi",
  paid: "Ödendi",
} as const;

type PanelRevenueViewProps = {
  finance: FinanceSummary;
  deals: PatientRow[];
  leadGrowth: LeadGrowthStats;
  doctors: PanelFormOption[];
  period: PanelPeriod;
};

function TopBarFallback() {
  return <div className="h-11 animate-pulse rounded-xl bg-panel-100" />;
}

export function PanelRevenueView({
  finance,
  deals,
  leadGrowth,
  doctors,
  period,
}: PanelRevenueViewProps) {
  const { fadeIn } = usePanelMotion();
  const [selected, setSelected] = useState<RecentRequest | null>(null);

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-panel-ink sm:text-3xl">
            Gelir & finans
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-panel-muted">
            Teklif, hakediş, gider ve tahsilat, randevu ve sağlık turizmi kayıtlarıyla senkron
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/panel/leads"
            className="inline-flex items-center gap-1 rounded-xl border border-panel-border px-3 py-2 text-sm font-medium text-panel-ink hover:bg-panel-50"
          >
            Lead CRM
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/panel/patients"
            className="inline-flex items-center gap-1 rounded-xl border border-panel-border px-3 py-2 text-sm font-medium text-panel-ink hover:bg-panel-50"
          >
            Hasta listesi
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      <Suspense fallback={<TopBarFallback />}>
        <PanelTopBar period={period} search="" compact />
      </Suspense>

      <PanelRevenueSection finance={finance} hideCrmLink />

      <PanelLeadGrowth stats={leadGrowth} revenuePage />

      <motion.section {...fadeIn} className="panel-card-lg overflow-hidden p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div className="flex items-center gap-2">
            <Receipt className="size-5 text-panel-600" aria-hidden />
            <div>
              <h2 className="text-lg font-semibold text-panel-ink">Vaka bazlı gelir</h2>
              <p className="text-sm text-panel-muted">
                Fiyat girilmiş kayıtlar, satıra tıklayarak finans alanlarını düzenleyin
              </p>
            </div>
          </div>
          <p className="text-sm text-panel-muted">
            Ort. vaka:{" "}
            <span className="font-semibold text-panel-ink">
              {formatMoney(finance.avgDealSize, "eur")}
            </span>
          </p>
        </div>

        {deals.length === 0 ? (
          <div className="rounded-xl border border-dashed border-panel-border bg-panel-50/80 px-4 py-10 text-center">
            <Banknote className="mx-auto mb-2 size-8 text-panel-400" aria-hidden />
            <p className="text-sm font-medium text-panel-ink">Henüz fiyatlandırılmış vaka yok</p>
            <p className="mt-1 text-xs text-panel-muted">
              Hasta veya lead kaydında &quot;Verilen fiyat&quot; alanını doldurun, burada otomatik
              görünür.
            </p>
            <Link
              href="/panel/patients"
              className="mt-4 inline-flex text-sm font-semibold text-panel-600 hover:text-panel-800"
            >
              Hasta listesine git →
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-panel-border bg-panel-50/80 text-xs text-panel-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Hasta</th>
                  <th className="px-4 py-3 font-semibold">Tip</th>
                  <th className="px-4 py-3 font-semibold">Teklif</th>
                  <th className="px-4 py-3 font-semibold">Hakediş</th>
                  <th className="px-4 py-3 font-semibold">Net gelir</th>
                  <th className="px-4 py-3 font-semibold">Ödeme</th>
                </tr>
              </thead>
              <tbody>
                {deals.map((deal) => {
                  const currency = deal.currency ?? "eur";
                  return (
                    <tr
                      key={deal.id}
                      className="cursor-pointer border-b border-panel-border/80 last:border-0 hover:bg-panel-50/80"
                      onClick={() => setSelected(deal)}
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium text-panel-ink">{deal.name}</p>
                        <p className="text-xs text-panel-muted">{deal.serviceTitle ?? "-"}</p>
                      </td>
                      <td className="px-4 py-3 text-panel-muted">
                        {deal.type === "health-tourism" ? "Turizm" : "Randevu"}
                      </td>
                      <td className="px-4 py-3 tabular-nums text-panel-ink">
                        {formatMoney(deal.quotedPrice, currency)}
                      </td>
                      <td className="px-4 py-3 tabular-nums text-panel-muted">
                        {formatMoney(deal.doctorPayout, currency)}
                      </td>
                      <td className="px-4 py-3 tabular-nums font-semibold text-emerald-700">
                        {formatMoney(deal.clinicRevenue, currency)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                            deal.paymentStatus === "paid"
                              ? "bg-emerald-100 text-emerald-800"
                              : deal.paymentStatus === "partial"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-slate-100 text-slate-700",
                          )}
                        >
                          {paymentLabels[deal.paymentStatus ?? "unpaid"]}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </motion.section>

      <RequestDetailDrawer
        request={selected}
        doctors={doctors}
        onClose={() => setSelected(null)}
        showClinicalForm
      />
    </div>
  );
}
