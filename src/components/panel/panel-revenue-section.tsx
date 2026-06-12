"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Banknote, PiggyBank, Receipt, TrendingUp } from "lucide-react";
import type { FinanceSummary } from "@/lib/panel/finance";
import { formatMoney } from "@/lib/panel/finance";
import { usePanelMotion } from "@/components/panel/panel-motion";

export function PanelRevenueSection({
  finance,
  hideCrmLink,
}: {
  finance: FinanceSummary;
  hideCrmLink?: boolean;
}) {
  const { fadeIn } = usePanelMotion();

  const cards = [
    {
      label: "Toplam teklif",
      value: formatMoney(finance.totalQuoted, "eur"),
      sub: `${finance.dealCount} vaka`,
      icon: Receipt,
      tint: "from-panel-50 to-white",
    },
    {
      label: "Doktor hakediş",
      value: formatMoney(finance.totalDoctorPayout, "eur"),
      sub: "Operasyon ödemeleri",
      icon: Banknote,
      tint: "from-violet-50 to-white",
    },
    {
      label: "Net klinik geliri",
      value: formatMoney(finance.totalClinicRevenue, "eur"),
      sub: `%${finance.marginPercent} marj`,
      icon: TrendingUp,
      tint: "from-emerald-50 to-white",
      highlight: true,
    },
    {
      label: "Tahsilat",
      value: `${finance.paidCount} / ${finance.dealCount}`,
      sub: `${finance.unpaidCount} bekleyen`,
      icon: PiggyBank,
      tint: "from-amber-50 to-white",
    },
  ];

  return (
    <motion.section {...fadeIn} className="panel-card-lg overflow-hidden p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-panel-ink">Gelir özeti</h2>
          <p className="text-sm text-panel-muted">
            Verilen fiyat − doktor hakediş − giderler = net klinik geliri
          </p>
        </div>
        <Link
          href={hideCrmLink ? "/panel/patients" : "/panel/leads"}
          className="inline-flex items-center gap-1 text-sm font-semibold text-panel-600 hover:text-panel-800"
        >
          {hideCrmLink ? "Hasta listesi" : "Lead CRM"}
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.label}
              className={`rounded-xl border bg-gradient-to-br p-4 ${
                card.highlight
                  ? "border-emerald-200/80 from-emerald-50/90 to-white shadow-sm"
                  : "border-panel-border"
              } ${card.tint}`}
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-panel-muted">
                  {card.label}
                </p>
                <Icon className="size-4 text-panel-600" aria-hidden />
              </div>
              <p className="text-2xl font-bold tabular-nums text-panel-ink">{card.value}</p>
              <p className="mt-1 text-xs text-panel-muted">{card.sub}</p>
            </article>
          );
        })}
      </div>

      {finance.dealCount === 0 ? (
        <p className="mt-4 rounded-lg bg-panel-50 px-3 py-2 text-sm text-panel-muted">
          Fiyat girilmiş vaka yok. Lead veya randevu detayından &quot;Verilen fiyat&quot; alanını
          doldurun.
        </p>
      ) : null}
    </motion.section>
  );
}
