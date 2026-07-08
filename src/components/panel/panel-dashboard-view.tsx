"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Building2, TrendingUp } from "lucide-react";
import { CountUp } from "@/components/panel/count-up";
import type { DashboardData } from "@/lib/panel/dashboard";
import { cn } from "@/lib/utils";

const STAGE_COLORS: Record<string, string> = {
  inquiry: "bg-panel-100 text-panel-700",
  qualified: "bg-blue-100 text-blue-700",
  sample_quote: "bg-amber-100 text-amber-700",
  negotiation: "bg-purple-100 text-purple-700",
  won: "bg-emerald-100 text-emerald-700",
  lost: "bg-red-100 text-red-700",
};

function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function FunnelChart({
  data,
  valueLabel,
  costLabel,
  stageLabels,
}: {
  data: DashboardData["stageFunnel"];
  valueLabel: string;
  costLabel: string;
  stageLabels: Record<string, string>;
}) {
  const chartData = data.map((d) => ({
    stage: stageLabels[d.stage] ?? d.stage,
    [valueLabel]: d.valueUsd,
    [costLabel]: d.costUsd,
    count: d.count,
  }));

  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="4 6" stroke="#e2e2e0" vertical={false} />
          <XAxis
            dataKey="stage"
            tick={{ fill: "#6b6b6b", fontSize: 11 }}
            axisLine={{ stroke: "#e2e2e0" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#6b6b6b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={48}
            tickFormatter={(v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : String(v))}
          />
          <Tooltip
            formatter={(value) => formatUsd(Number(value))}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #e2e2e0",
              background: "#ffffff",
              boxShadow: "0 8px 24px rgb(15 23 42 / 0.08)",
              fontSize: 12,
            }}
          />
          <Bar dataKey={valueLabel} fill="#febc05" radius={[6, 6, 0, 0]} maxBarSize={28} />
          <Bar dataKey={costLabel} fill="#1a1a1a" radius={[6, 6, 0, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PanelDashboardView({ data }: { data: DashboardData }) {
  const t = useTranslations("panel.dashboard");

  const stageLabels = Object.fromEntries(
    (["inquiry", "qualified", "sample_quote", "negotiation", "won", "lost"] as const).map((s) => [
      s,
      t(`stage.${s}`),
    ]),
  );

  const metricCards: { label: string; value: number; prefix?: string }[] = [
    { label: t("totalCompanies"), value: data.metrics.totalCompanies },
    { label: t("openDeals"), value: data.metrics.openDeals },
    { label: t("openValue"), value: data.metrics.openValueUsd, prefix: "$" },
    { label: t("overdueFollowUps"), value: data.metrics.overdueFollowUps },
  ];

  const revenueCards: { label: string; value: number; prefix?: string; suffix?: string; tone?: "positive" | "neutral" }[] = [
    { label: t("wonDeals"), value: data.metrics.wonDeals },
    { label: t("wonValue"), value: data.metrics.wonValueUsd, prefix: "$" },
    { label: t("wonCost"), value: data.metrics.wonCostUsd, prefix: "$" },
    {
      label: t("wonMargin"),
      value: data.metrics.wonMarginUsd,
      prefix: "$",
      tone: data.metrics.wonMarginUsd >= 0 ? "positive" : "neutral",
    },
  ];

  const maxCompanyValue = Math.max(1, ...data.topCompanies.map((c) => c.valueUsd));

  return (
    <div className="space-y-6 lg:space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-panel-ink">{t("title")}</h1>
        <p className="mt-1 text-sm text-panel-muted">{t("subtitle")}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metricCards.map((card) => (
          <div key={card.label} className="panel-card p-4">
            <p className="text-xs font-medium text-panel-muted">{card.label}</p>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-panel-ink">
              {card.prefix}
              <CountUp value={card.value} />
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-panel-800 bg-gradient-to-br from-panel-900 via-panel-800 to-black p-4 shadow-panel-lg sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp className="size-4 text-accent-400" aria-hidden />
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/80">
            {t("wonDeals")} · {t("wonValue")} / {t("wonCost")} / {t("wonMargin")}
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {revenueCards.map((card) => (
            <div key={card.label} className="rounded-xl bg-white/5 p-4">
              <p className="text-xs font-medium text-white/60">{card.label}</p>
              <p
                className={cn(
                  "mt-2 text-2xl font-semibold tabular-nums",
                  card.tone === "positive" ? "text-accent-400" : "text-white",
                )}
              >
                {card.prefix}
                <CountUp value={card.value} />
              </p>
            </div>
          ))}
          <div className="rounded-xl bg-white/5 p-4">
            <p className="text-xs font-medium text-white/60">{t("wonMarginPct")}</p>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-accent-400">
              {data.metrics.wonMarginPct != null ? `${data.metrics.wonMarginPct.toFixed(1)}%` : "—"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        <div className="panel-card-lg p-4 sm:p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-panel-ink">{t("funnelTitle")}</h2>
            <div className="flex items-center gap-3 text-xs text-panel-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-accent-500" />
                {t("funnelValueLegend")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-panel-900" />
                {t("funnelCostLegend")}
              </span>
            </div>
          </div>
          <FunnelChart
            data={data.stageFunnel}
            valueLabel={t("funnelValueLegend")}
            costLabel={t("funnelCostLegend")}
            stageLabels={stageLabels}
          />
        </div>

        <div className="panel-card-lg p-4 sm:p-6">
          <h2 className="mb-4 text-lg font-semibold text-panel-ink">{t("topCompaniesTitle")}</h2>
          {data.topCompanies.length > 0 ? (
            <ul className="space-y-3">
              {data.topCompanies.map((company) => (
                <li key={company.id}>
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex min-w-0 items-center gap-1.5 truncate text-sm font-medium text-panel-ink">
                      <Building2 className="size-3.5 shrink-0 text-panel-400" aria-hidden />
                      <span className="truncate">{company.name}</span>
                    </p>
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-panel-ink">
                      {formatUsd(company.valueUsd)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-panel-100">
                    <div
                      className="h-full rounded-full bg-accent-500"
                      style={{ width: `${Math.max(4, (company.valueUsd / maxCompanyValue) * 100)}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-panel-muted">{t("dealCount", { count: company.dealCount })}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-panel-muted">{t("noCompanies")}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        <div className="panel-card-lg p-4 sm:p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-panel-ink">{t("recentDealsTitle")}</h2>
            <Link
              href="/panel/pipeline"
              className="text-sm font-semibold text-panel-600 hover:text-panel-800"
            >
              {t("viewPipeline")} →
            </Link>
          </div>
          {data.recentDeals.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-panel-border text-left text-xs font-semibold uppercase tracking-wide text-panel-muted">
                    <th className="pb-2 pr-3">{t("colDeal")}</th>
                    <th className="pb-2 pr-3">{t("colCompany")}</th>
                    <th className="pb-2 pr-3">{t("colStage")}</th>
                    <th className="pb-2 pr-3 text-right">{t("colValue")}</th>
                    <th className="pb-2 pr-3 text-right">{t("colCost")}</th>
                    <th className="pb-2 pr-3 text-right">{t("colMargin")}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentDeals.map((deal) => (
                    <tr key={deal.id} className="border-b border-panel-border/60 last:border-0">
                      <td className="py-2.5 pr-3 font-medium text-panel-ink">{deal.title}</td>
                      <td className="py-2.5 pr-3 text-panel-muted">{deal.companyLabel}</td>
                      <td className="py-2.5 pr-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                            STAGE_COLORS[deal.stage] ?? "bg-panel-100 text-panel-700"
                          }`}
                        >
                          {t(`stage.${deal.stage}`)}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 text-right tabular-nums text-panel-ink">
                        {deal.valueUsd != null ? formatUsd(deal.valueUsd) : "—"}
                      </td>
                      <td className="py-2.5 pr-3 text-right tabular-nums text-panel-muted">
                        {deal.costUsd != null ? formatUsd(deal.costUsd) : "—"}
                      </td>
                      <td
                        className={cn(
                          "py-2.5 pr-3 text-right tabular-nums font-medium",
                          deal.marginUsd == null
                            ? "text-panel-muted"
                            : deal.marginUsd >= 0
                              ? "text-emerald-700"
                              : "text-red-700",
                        )}
                      >
                        {deal.marginUsd != null ? formatUsd(deal.marginUsd) : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-panel-muted">{t("noDeals")}</p>
          )}
        </div>

        <div className="panel-card-lg p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-panel-ink">{t("followUpsTitle")}</h2>
            <Link
              href="/panel/activities"
              className="text-sm font-semibold text-panel-600 hover:text-panel-800"
            >
              {t("viewAll")} →
            </Link>
          </div>
          {data.upcomingFollowUps.length > 0 ? (
            <ul className="space-y-3">
              {data.upcomingFollowUps.map((item) => (
                <li key={item.id} className="text-sm">
                  <p className="font-medium text-panel-ink">{item.companyLabel}</p>
                  <p className="text-panel-muted">{item.content}</p>
                  <p className="mt-0.5 text-xs text-panel-muted">
                    {new Date(item.followUpDate).toLocaleDateString()}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-panel-muted">{t("noFollowUps")}</p>
          )}
        </div>
      </div>
    </div>
  );
}
