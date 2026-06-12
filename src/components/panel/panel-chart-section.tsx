"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import { PanelTopBar } from "@/components/panel/panel-top-bar";
import { RequestsChart } from "@/components/panel/requests-chart";
import type { DailyRequestCount } from "@/lib/panel/dashboard";
import type { PanelPeriod } from "@/lib/panel/filters";
import { usePanelMotion } from "@/components/panel/panel-motion";

function SegmentFallback() {
  return <div className="h-9 w-48 animate-pulse rounded-xl bg-panel-100" />;
}

export function PanelChartSection({
  data,
  period,
  search,
}: {
  data: DailyRequestCount[];
  period: PanelPeriod;
  search: string;
}) {
  const { fadeIn } = usePanelMotion();

  const periodLabel =
    period === "today" ? "Günlük" : period === "week" ? "Haftalık" : "Aylık";

  return (
    <motion.section {...fadeIn} layout className="panel-card-lg p-4 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-panel-ink sm:text-xl">Talep analitiği</h2>
          <p className="mt-1 text-sm text-panel-muted">
            Randevu ve sağlık turizmi, {periodLabel.toLowerCase()} görünüm
          </p>
        </div>
        <Suspense fallback={<SegmentFallback />}>
          <PanelTopBar period={period} search={search} compact />
        </Suspense>
      </div>
      <div className="mt-6">
        <RequestsChart data={data} />
      </div>
    </motion.section>
  );
}
