"use client";

import Link from "next/link";
import { Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Stethoscope, TrendingUp } from "lucide-react";
import { PanelTopBar } from "@/components/panel/panel-top-bar";
import { MetricCards } from "@/components/panel/metric-cards";
import { PanelQuickActions } from "@/components/panel/panel-quick-actions";
import { PanelChartSection } from "@/components/panel/panel-chart-section";
import { PanelInsightsColumn } from "@/components/panel/panel-insights-column";
import { AppointmentsCalendar } from "@/components/panel/appointments-calendar";
import { RecentRequestsTable } from "@/components/panel/recent-requests-table";
import { PanelDashboardHero } from "@/components/panel/panel-dashboard-hero";
import { PanelDashboardChartExtras } from "@/components/panel/panel-dashboard-chart-extras";
import { DoctorWorkloadBoard } from "@/components/panel/doctor-workload-board";
import type { DashboardData } from "@/lib/panel/dashboard";
import type { DoctorWorkload } from "@/lib/panel/clinical-cycle";
import { usePanelMotion } from "@/components/panel/panel-motion";

function TopBarFallback() {
  return <div className="h-11 animate-pulse rounded-xl bg-panel-100" />;
}

type PanelDashboardViewProps = {
  data: DashboardData;
  operationsPreview?: {
    doctorWorkload: DoctorWorkload[];
    todayCount: number;
    healthTourismActive: number;
  };
};

export function PanelDashboardView({ data, operationsPreview }: PanelDashboardViewProps) {
  const { reduced } = usePanelMotion();
  const pageKey = `${data.period}-${data.search}`;

  const pendingCount = data.metrics.pendingApproval.value;
  const todayAppointments = operationsPreview?.todayCount ?? 0;
  const healthTourismActive = operationsPreview?.healthTourismActive ?? data.metrics.healthTourism.value;

  return (
    <div className="space-y-6 lg:space-y-8">
      <PanelDashboardHero
        pendingCount={pendingCount}
        todayAppointments={todayAppointments}
        healthTourismActive={healthTourismActive}
      />

      <PanelQuickActions />

      <Suspense fallback={<TopBarFallback />}>
        <PanelTopBar period={data.period} search={data.search} />
      </Suspense>

      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          layout
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="space-y-6 lg:space-y-8"
        >
          <MetricCards metrics={data.metrics} period={data.period} />

          <Link
            href="/panel/revenue"
            className="panel-card flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-emerald-50/90 to-panel-50/80 p-4 transition-colors hover:border-panel-300 sm:p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <TrendingUp className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-semibold text-panel-ink">Gelir & finans</p>
                <p className="text-sm text-panel-muted">
                  Özet, tahsilat, pipeline ve vaka bazlı gelir tablosu
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-panel-600">
              Gelir sayfasına git
              <ArrowRight className="size-4" />
            </span>
          </Link>

          <div className="grid gap-4 lg:grid-cols-3 lg:gap-6 lg:items-start">
            <div className="flex flex-col gap-4 lg:col-span-2 lg:gap-5">
              <PanelChartSection
                data={data.chartData}
                period={data.period}
                search={data.search}
              />
              <PanelDashboardChartExtras
                metrics={data.metrics}
                insights={data.insights}
                recentRequests={data.recentRequests}
                todayAppointments={todayAppointments}
              />
            </div>
            <PanelInsightsColumn
              insights={data.insights}
              doctors={data.formOptions.doctors}
            />
          </div>

          {operationsPreview ? (
            <section className="panel-card-lg p-4 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Stethoscope className="size-5 text-panel-600" aria-hidden />
                  <div>
                    <h2 className="text-lg font-semibold text-panel-ink">Operasyon özeti</h2>
                    <p className="text-sm text-panel-muted">Doktor kapasitesi ve aktif vakalar</p>
                  </div>
                </div>
                <Link
                  href="/panel/operations"
                  className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-panel-600 hover:text-panel-800"
                >
                  Tümünü gör
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
              <DoctorWorkloadBoard workload={operationsPreview.doctorWorkload.slice(0, 3)} />
            </section>
          ) : null}

          <div id="calendar" className="scroll-mt-4">
            <section className="panel-card-lg p-4 sm:p-6">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-panel-ink">Randevu takvimi</h2>
                  <p className="mt-1 text-sm text-panel-muted">
                    Güne tıklayın — hastalar ve operasyon aşamaları listelenir
                  </p>
                </div>
                <Link
                  href="/panel/booking"
                  className="text-sm font-semibold text-panel-600 hover:text-panel-800"
                >
                  Randevu merkezi →
                </Link>
              </div>
              <AppointmentsCalendar
                days={data.calendarDays}
                month={data.calendarMonth.month}
                year={data.calendarMonth.year}
                requestsByPreferredDate={data.requestsByPreferredDate}
                doctors={data.formOptions.doctors}
                services={data.formOptions.services}
                openBookingOnDayClick={false}
              />
            </section>
          </div>

          <section>
            <h2 className="text-lg font-semibold text-panel-ink">Son talepler</h2>
            <p className="mt-1 text-sm text-panel-muted">
              Satıra tıklayarak hasta döngüsünü ve klinik kaydı düzenleyin.
            </p>
            <div className="mt-4">
              <RecentRequestsTable
                requests={data.recentRequests}
                doctors={data.formOptions.doctors}
              />
            </div>
          </section>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
