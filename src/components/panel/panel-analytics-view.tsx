"use client";

import { Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  BarChart3,
  Globe2,
  MousePointerClick,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { PanelTopBar } from "@/components/panel/panel-top-bar";
import { AnalyticsTrafficChart } from "@/components/panel/analytics-traffic-chart";
import { AnalyticsIntegrationHub } from "@/components/panel/analytics-integration-hub";
import { Sparkline } from "@/components/panel/sparkline";
import type { AnalyticsDashboardData, AnalyticsKpi } from "@/lib/analytics/types";
import type { PanelPeriod } from "@/lib/panel/filters";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

type PanelAnalyticsViewProps = {
  data: AnalyticsDashboardData;
  period: PanelPeriod;
  canEditIntegrations: boolean;
};

function TopBarFallback() {
  return <div className="h-11 animate-pulse rounded-xl bg-panel-100" />;
}

export function PanelAnalyticsView({
  data,
  period,
  canEditIntegrations,
}: PanelAnalyticsViewProps) {
  const { fadeIn } = usePanelMotion();
  const primaryKpis = data.kpis.filter((kpi) =>
    ["users", "sessions", "pageViews", "conversions"].includes(kpi.key),
  );
  const secondaryKpis = data.kpis.filter((kpi) =>
    ["avgDuration", "bounceRate", "conversionRate"].includes(kpi.key),
  );

  return (
    <div className="space-y-6 lg:space-y-8">
      <AnalyticsHero data={data} />

      <Suspense fallback={<TopBarFallback />}>
        <PanelTopBar period={period} search="" compact />
      </Suspense>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {primaryKpis.map((kpi, index) => (
          <KpiCard key={kpi.key} kpi={kpi} delay={index * 0.04} featured />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(280px,1fr)]">
        <section className="panel-card-lg p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-panel-ink">Site trafiği</h2>
              <p className="text-sm text-panel-muted">Oturum ve kullanıcı trendi</p>
            </div>
            <DataSourceBadge source={data.dataSource} />
          </div>
          <AnalyticsTrafficChart data={data.trafficSeries} />
        </section>

        <section className="panel-card-lg p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-panel-ink">Kanallar</h2>
          <p className="mt-1 text-sm text-panel-muted">Oturum dağılımı</p>
          <ul className="mt-5 space-y-3">
            {data.channels.map((channel) => (
              <li key={channel.name}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-panel-ink">{channel.name}</span>
                  <span className="tabular-nums text-panel-muted">
                    {channel.sessions.toLocaleString("tr-TR")} · %{channel.percentage}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-panel-100">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${channel.percentage}%`,
                      backgroundColor: channel.color,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {secondaryKpis.map((kpi) => (
          <KpiCard key={kpi.key} kpi={kpi} compact />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="panel-card-lg overflow-hidden p-4 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <BarChart3 className="size-5 text-panel-600" aria-hidden />
            <div>
              <h2 className="text-lg font-semibold text-panel-ink">En çok görüntülenen sayfalar</h2>
              <p className="text-sm text-panel-muted">Landing ve hizmet sayfaları</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-panel-border text-xs text-panel-muted">
                <tr>
                  <th className="py-2 pr-3 font-semibold">Sayfa</th>
                  <th className="py-2 text-right font-semibold">Görüntüleme</th>
                </tr>
              </thead>
              <tbody>
                {data.topPages.map((page) => (
                  <tr key={page.path} className="border-b border-panel-border/70 last:border-0">
                    <td className="py-3 pr-3">
                      <p className="font-medium text-panel-ink">{page.title}</p>
                      <p className="font-mono text-xs text-panel-muted">{page.path}</p>
                    </td>
                    <td className="py-3 text-right tabular-nums text-panel-ink">
                      {page.views.toLocaleString("tr-TR")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel-card-lg p-4 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <MousePointerClick className="size-5 text-emerald-600" aria-hidden />
            <div>
              <h2 className="text-lg font-semibold text-panel-ink">Dönüşümler</h2>
              <p className="text-sm text-panel-muted">Gerçek form verisi (operasyonel)</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <ConversionStat label="Toplam form" value={data.conversions.formSubmissions} />
            <ConversionStat label="Randevu" value={data.conversions.appointments} />
            <ConversionStat label="Sağlık turizmi" value={data.conversions.healthTourism} />
          </div>

          <div className="mt-4 rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-emerald-800">
              Dönüşüm oranı
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-emerald-900">
              %{data.conversions.conversionRate}
            </p>
            <p className="mt-1 text-xs text-emerald-800/80">
              Form gönderimi / oturum (seçili dönem)
            </p>
          </div>

          <div className="mt-4 h-12">
            <Sparkline data={data.conversions.sparkline} stroke="#10b981" />
          </div>

          <Link
            href="/panel/leads"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-panel-600 hover:text-panel-800"
          >
            Lead CRM&apos;de detay
            <ArrowRight className="size-4" />
          </Link>
        </section>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <AudienceCard title="Cihaz" rows={data.devices.map((d) => ({ label: d.label, value: d.percentage }))} />
        <AudienceCard
          title="Dil / locale"
          icon={Globe2}
          rows={data.locales.map((d) => ({ label: d.label, value: d.percentage }))}
        />
      </div>

      <motion.section {...fadeIn} className="panel-card-lg p-4 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="size-5 text-violet-600" aria-hidden />
          <h2 className="text-lg font-semibold text-panel-ink">Öneriler</h2>
        </div>
        <ul className="space-y-2 text-sm text-panel-ink">
          {data.recommendations.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-panel-400">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </motion.section>

      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-panel-ink">Pazarlama entegrasyonları</h2>
          <p className="mt-1 text-sm text-panel-muted">
            Google Analytics, Ads, Meta Pixel ve Search Console, bağlantı durumu ve kurulum
          </p>
        </div>
        <AnalyticsIntegrationHub
          integrations={data.integrations}
          initialValues={{
            ga4MeasurementId: data.config.ga4MeasurementId,
            gtmContainerId: data.config.gtmContainerId,
            googleAdsCustomerId: data.config.googleAdsCustomerId,
            metaPixelId: data.config.metaPixelId,
            searchConsoleProperty: data.config.searchConsoleProperty,
          }}
          canEdit={canEditIntegrations}
        />
      </section>
    </div>
  );
}

function AnalyticsHero({ data }: { data: AnalyticsDashboardData }) {
  const { fadeIn, reduced } = usePanelMotion();
  const t = useTranslations("panel.analytics");
  const connectedCount = data.integrations.filter((item) => item.status !== "disconnected").length;

  return (
    <motion.section
      {...fadeIn}
      className="relative overflow-hidden rounded-2xl border border-panel-border bg-gradient-to-br from-slate-950 via-panel-900 to-indigo-950 p-6 text-white shadow-panel-lg sm:p-8"
    >
      {data.dataSource !== "live" ? (
        <div className="relative mb-4 rounded-xl border border-amber-300/30 bg-amber-400/15 px-4 py-3 text-sm text-amber-50">
          {t("previewBanner")}
        </div>
      ) : null}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(56,189,248,0.35), transparent 42%), radial-gradient(circle at 85% 0%, rgba(99,102,241,0.35), transparent 36%)",
        }}
      />
      {!reduced ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full bg-sky-400/20 blur-3xl"
          animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            <BarChart3 className="size-3.5" aria-hidden />
            Web analitik merkezi
          </p>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            Site trafiği & pazarlama performansı
          </h1>
          <p className="mt-2 text-sm text-white/75 sm:text-base">
            {data.config.siteUrl}, ziyaretçi davranışı, kanallar ve form dönüşümleri tek ekranda.
            GA4 API bağlandığında canlı veri akışı başlar.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <HeroStat label="Entegrasyon" value={connectedCount} suffix={`/ ${data.integrations.length}`} />
          <HeroStat
            label="Form"
            value={data.conversions.formSubmissions}
            suffix="bu dönem"
            highlight={data.conversions.trend > 0}
          />
          <HeroStat
            label="Mod"
            value={data.dataSource === "live" ? "Canlı" : "Önizleme"}
            suffix={data.dataSource === "live" ? "GA4" : "demo trafik"}
            className="col-span-2 sm:col-span-1"
          />
        </div>
      </div>
    </motion.section>
  );
}

function HeroStat({
  label,
  value,
  suffix,
  highlight,
  className,
}: {
  label: string;
  value: number | string;
  suffix: string;
  highlight?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border px-3 py-3 backdrop-blur-sm sm:px-4",
        highlight ? "border-emerald-400/40 bg-emerald-500/15" : "border-white/15 bg-white/10",
        className,
      )}
    >
      <p className="text-xl font-bold tabular-nums sm:text-2xl">{value}</p>
      <p className="text-[10px] font-medium uppercase tracking-wide text-white/60">{label}</p>
      <p className="text-xs text-white/50">{suffix}</p>
    </div>
  );
}

function DataSourceBadge({ source }: { source: "live" | "preview" }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide",
        source === "live"
          ? "border-emerald-300 bg-emerald-50 text-emerald-800"
          : "border-amber-300 bg-amber-50 text-amber-900",
      )}
    >
      {source === "live" ? "Canlı GA4" : "Önizleme verisi"}
    </span>
  );
}

function KpiCard({
  kpi,
  delay = 0,
  featured = false,
  compact = false,
}: {
  kpi: AnalyticsKpi;
  delay?: number;
  featured?: boolean;
  compact?: boolean;
}) {
  const { fadeIn } = usePanelMotion();
  const trendUp = kpi.trend >= 0;
  const displayValue =
    kpi.format === "duration" || kpi.format === "percent"
      ? kpi.suffix ?? kpi.value
      : kpi.value.toLocaleString("tr-TR");

  const sourceLabel =
    kpi.source === "operational" ? "Operasyonel" : kpi.source === "live" ? "Canlı" : "Önizleme";

  return (
    <motion.article
      {...fadeIn}
      transition={{ delay }}
      className={cn(
        "panel-card bg-gradient-to-br p-4 sm:p-5",
        featured ? "from-panel-50 to-white" : "from-white to-panel-50/80",
        compact && "sm:p-4",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-panel-muted">{kpi.label}</p>
          <p
            className={cn(
              "mt-2 font-semibold tabular-nums tracking-tight text-panel-ink",
              featured ? "text-[clamp(1.5rem,1.2rem+1vw,2rem)]" : "text-2xl",
            )}
          >
            {displayValue}
          </p>
          <p className="mt-1 text-[11px] text-panel-muted">{sourceLabel}</p>
          {kpi.trend !== 0 ? (
            <div
              className={cn(
                "mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold",
                trendUp ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700",
              )}
            >
              {trendUp ? (
                <TrendingUp className="size-3" aria-hidden />
              ) : (
                <TrendingDown className="size-3" aria-hidden />
              )}
              {kpi.trend > 0 ? "+" : ""}
              {kpi.trend}%
            </div>
          ) : null}
        </div>
        {!compact ? (
          <div className="w-16 shrink-0 pt-1">
            <Sparkline
              data={kpi.sparkline}
              stroke={kpi.source === "operational" ? "#10b981" : "#2563eb"}
            />
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}

function ConversionStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-panel-border bg-panel-50/80 px-3 py-3 text-center">
      <p className="text-xl font-semibold tabular-nums text-panel-ink">{value}</p>
      <p className="mt-1 text-[11px] text-panel-muted">{label}</p>
    </div>
  );
}

function AudienceCard({
  title,
  rows,
  icon: Icon = BarChart3,
}: {
  title: string;
  rows: Array<{ label: string; value: number }>;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <section className="panel-card-lg p-4 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Icon className="size-5 text-panel-600" aria-hidden />
        <h2 className="text-lg font-semibold text-panel-ink">{title}</h2>
      </div>
      <ul className="space-y-3">
        {rows.map((row) => (
          <li key={row.label}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-panel-ink">{row.label}</span>
              <span className="tabular-nums text-panel-muted">%{row.value}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-panel-100">
              <div
                className="h-full rounded-full bg-panel-600"
                style={{ width: `${row.value}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
