"use client";

import { Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PanelTopBar } from "@/components/panel/panel-top-bar";
import { RecentRequestsTable } from "@/components/panel/recent-requests-table";
import type { RecentRequest } from "@/lib/panel/dashboard";
import type { PanelPeriod } from "@/lib/panel/filters";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import { usePanelMotion } from "@/components/panel/panel-motion";

function TopBarFallback() {
  return <div className="h-11 animate-pulse rounded-xl bg-panel-100" />;
}

export function PanelListView({
  title,
  description,
  requests,
  period,
  search,
  basePath,
  doctors = [],
}: {
  title: string;
  description: string;
  requests: RecentRequest[];
  period: PanelPeriod;
  search: string;
  basePath: string;
  doctors?: PanelFormOption[];
}) {
  const { reduced } = usePanelMotion();
  const pageKey = `${basePath}-${period}-${search}`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-h1 font-medium text-panel-ink">{title}</h1>
        <p className="mt-2 text-sm text-panel-muted">{description}</p>
      </div>

      <Suspense fallback={<TopBarFallback />}>
        <PanelTopBar period={period} search={search} basePath={basePath} />
      </Suspense>

      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          layout
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          <RecentRequestsTable requests={requests} doctors={doctors} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
