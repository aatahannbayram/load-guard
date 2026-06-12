"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Globe2,
  Inbox,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type { DashboardMetrics } from "@/lib/panel/dashboard";
import type { PanelPeriod } from "@/lib/panel/filters";
import { CountUp } from "@/components/panel/count-up";
import { Sparkline } from "@/components/panel/sparkline";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

const cardConfig: Array<{
  key: keyof DashboardMetrics;
  label: string;
  icon: typeof Inbox;
  tint: string;
  iconTint: string;
  spark: string;
  invertTrend?: boolean;
  hideTrend?: boolean;
}> = [
  {
    key: "totalRequests",
    label: "Toplam talep",
    icon: Inbox,
    tint: "from-panel-50 to-panel-100/80",
    iconTint: "bg-panel-600 text-white",
    spark: "#2563eb",
  },
  {
    key: "newRequests",
    label: "Yeni talep",
    icon: CalendarDays,
    tint: "from-slate-50 to-panel-50",
    iconTint: "bg-panel-100 text-panel-700",
    spark: "#3b82f6",
  },
  {
    key: "avgResponseHours",
    label: "Ort. yanıt süresi",
    icon: Clock3,
    tint: "from-violet-50 to-panel-50",
    iconTint: "bg-violet-100 text-violet-700",
    spark: "#6366f1",
    invertTrend: true,
  },
  {
    key: "healthTourism",
    label: "Sağlık turizmi",
    icon: Globe2,
    tint: "from-sky-50 to-panel-50",
    iconTint: "bg-sky-100 text-sky-700",
    spark: "#0ea5e9",
  },
  {
    key: "pendingApproval",
    label: "Onay bekleyen",
    icon: Inbox,
    tint: "from-amber-50 to-orange-50",
    iconTint: "bg-amber-100 text-amber-800",
    spark: "#f59e0b",
    hideTrend: true,
  },
  {
    key: "confirmed",
    label: "Onaylanan",
    icon: CheckCircle2,
    tint: "from-emerald-50 to-panel-50",
    iconTint: "bg-emerald-100 text-emerald-700",
    spark: "#10b981",
  },
];

function periodSub(period: PanelPeriod) {
  if (period === "today") return "Bugün";
  if (period === "week") return "Son 7 gün";
  return "Son 30 gün";
}

export function MetricCards({
  metrics,
  period,
}: {
  metrics: DashboardMetrics;
  period: PanelPeriod;
}) {
  const { container, item, cardHover, reduced } = usePanelMotion();
  const sub = periodSub(period);

  return (
    <motion.div
      layout
      variants={container}
      initial="hidden"
      animate="show"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6"
    >
      {cardConfig.map(({ key, label, icon: Icon, tint, iconTint, spark, invertTrend, hideTrend }) => {
        const block = metrics[key];
        const rawTrendUp = block.trend >= 0;
        const trendUp = invertTrend ? !rawTrendUp : rawTrendUp;
        const showTrend = !hideTrend && key !== "pendingApproval";

        return (
          <motion.article
            key={key}
            layout
            variants={item}
            whileHover={cardHover}
            className={cn(
              "panel-card bg-gradient-to-br p-4 sm:p-5",
              tint,
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-panel-muted">{label}</p>
                <p className="mt-2 text-[clamp(1.65rem,1.4rem+1vw,2.1rem)] font-semibold leading-none tabular-nums tracking-tight text-panel-ink">
                  {reduced ? (
                    <>
                      {block.value}
                      {block.suffix ? (
                        <span className="ml-1 text-base font-normal text-panel-muted">
                          {block.suffix}
                        </span>
                      ) : null}
                    </>
                  ) : (
                    <>
                      <CountUp value={block.value} />
                      {block.suffix ? (
                        <span className="ml-1 text-base font-normal text-panel-muted">
                          {block.suffix}
                        </span>
                      ) : null}
                    </>
                  )}
                </p>
                <p className="mt-1 text-[11px] text-panel-muted">{sub}</p>
                {showTrend ? (
                  <div
                    className={cn(
                      "mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold",
                      trendUp ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-600",
                    )}
                  >
                    {trendUp ? (
                      <TrendingUp className="size-3" aria-hidden />
                    ) : (
                      <TrendingDown className="size-3" aria-hidden />
                    )}
                    {block.trend > 0 ? "+" : ""}
                    {block.trend}%
                  </div>
                ) : null}
              </div>
              <div className="flex flex-col items-end gap-2">
                <div
                  className={cn(
                    "inline-flex size-10 items-center justify-center rounded-xl",
                    iconTint,
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                </div>
                {key !== "avgResponseHours" ? (
                  <Sparkline data={block.sparkline} stroke={spark} />
                ) : null}
              </div>
            </div>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
