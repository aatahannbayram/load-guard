"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Target, TrendingUp, Users, Zap } from "lucide-react";
import Link from "next/link";
import type { LeadGrowthStats } from "@/lib/panel/lead-analytics";
import { leadStageLabels, formatMoney } from "@/lib/panel/finance";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

export function PanelLeadGrowth({
  stats,
  revenuePage,
}: {
  stats: LeadGrowthStats;
  revenuePage?: boolean;
}) {
  const { fadeIn } = usePanelMotion();

  const cards = [
    {
      label: "Yeni lead",
      value: String(stats.newThisPeriod),
      sub: `${stats.newTrend >= 0 ? "+" : ""}${stats.newTrend}% önceki dönem`,
      icon: Users,
      up: stats.newTrend >= 0,
    },
    {
      label: "Kazanılan",
      value: String(stats.wonThisPeriod),
      sub: `%${stats.conversionRate} dönüşüm`,
      icon: Target,
      up: true,
    },
    {
      label: "Pipeline değeri",
      value: formatMoney(stats.pipelineValue, "eur"),
      sub: "Açık teklifler",
      icon: TrendingUp,
      up: true,
    },
    {
      label: "Potansiyel",
      value: formatMoney(stats.potentialValue, "eur"),
      sub: "Nitelikli + teklif",
      icon: Zap,
      up: true,
    },
  ];

  return (
    <motion.section {...fadeIn} className="panel-card-lg space-y-5 p-4 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-panel-ink">
            {revenuePage ? "Pipeline & potansiyel gelir" : "Lead & müşteri büyümesi"}
          </h2>
          <p className="text-sm text-panel-muted">
            {revenuePage
              ? "Açık teklifler ve dönüşüm, lead kayıtlarıyla senkron"
              : "Potansiyel gelir, kaynak dağılımı ve büyüme önerileri"}
          </p>
        </div>
        {!revenuePage ? (
          <Link
            href="/panel/leads"
            className="inline-flex items-center gap-1 text-sm font-semibold text-panel-600 hover:text-panel-800"
          >
            CRM&apos;e git
            <ArrowUpRight className="size-4" />
          </Link>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <article
              key={c.label}
              className="rounded-xl border border-panel-border bg-gradient-to-br from-panel-50/80 to-white p-4"
            >
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-panel-muted">
                  {c.label}
                </p>
                <Icon className="size-4 text-panel-600" />
              </div>
              <p className="text-2xl font-bold tabular-nums text-panel-ink">{c.value}</p>
              <p
                className={cn(
                  "mt-1 text-xs",
                  c.up ? "text-emerald-700" : "text-panel-muted",
                )}
              >
                {c.sub}
              </p>
            </article>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-panel-border p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-panel-muted">
            Kaynak dağılımı
          </p>
          {stats.bySource.length === 0 ? (
            <p className="text-sm text-panel-muted">Bu dönemde kayıt yok.</p>
          ) : (
            <ul className="space-y-2">
              {stats.bySource.map((s) => (
                <li key={s.source} className="flex items-center justify-between text-sm">
                  <span className="text-panel-ink">{s.label}</span>
                  <span className="font-semibold tabular-nums text-panel-700">{s.count}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-[11px] text-panel-muted">
            Web formu = otomatik · Telefon / panel = manuel kayıt
          </p>
        </div>

        <div className="rounded-xl border border-panel-border p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-panel-muted">
            Pipeline aşamaları
          </p>
          <ul className="space-y-2">
            {stats.byStage
              .filter((s) => s.count > 0)
              .map((s) => (
                <li key={s.stage} className="flex items-center justify-between text-sm">
                  <span className="text-panel-ink">{leadStageLabels[s.stage]}</span>
                  <span className="text-panel-muted">
                    {s.count}
                    {s.value > 0 ? ` · ${formatMoney(s.value, "eur")}` : ""}
                  </span>
                </li>
              ))}
          </ul>
        </div>
      </div>

      {stats.recommendations.length > 0 ? (
        <div className="rounded-xl border border-sky-200/80 bg-sky-50/60 p-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-sky-800">
            Büyüme önerileri
          </p>
          <ul className="space-y-1.5 text-sm text-sky-950">
            {stats.recommendations.map((r, i) => (
              <li key={i}>• {r}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </motion.section>
  );
}
