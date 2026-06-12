"use client";

import { motion } from "framer-motion";
import { Globe2, Sparkles, TrendingUp } from "lucide-react";
import { usePanelMotion } from "@/components/panel/panel-motion";

type PanelDashboardHeroProps = {
  pendingCount: number;
  todayAppointments: number;
  healthTourismActive: number;
};

export function PanelDashboardHero({
  pendingCount,
  todayAppointments,
  healthTourismActive,
}: PanelDashboardHeroProps) {
  const { fadeIn, reduced } = usePanelMotion();

  return (
    <motion.section
      {...fadeIn}
      className="relative overflow-hidden rounded-2xl border border-panel-border bg-gradient-to-br from-panel-900 via-panel-800 to-sky-900 p-6 text-white shadow-panel-lg sm:p-8"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(56,189,248,0.4), transparent 40%), radial-gradient(circle at 80% 0%, rgba(139,92,246,0.35), transparent 35%)",
        }}
      />
      {!reduced ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-sky-400/20 blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            <Sparkles className="size-3.5" aria-hidden />
            See Well Klinik OS
          </p>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            Operasyon merkezi
          </h1>
          <p className="mt-2 text-sm text-white/75 sm:text-base">
            Randevu, sağlık turizmi ve hasta döngüsünü tek panelden yönetin. Doktor kapasitesi,
            alerji uyarıları ve operasyon aşamaları gerçek zamanlı.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          <HeroStat icon={TrendingUp} label="Bugün" value={todayAppointments} suffix="randevu" />
          <HeroStat icon={Globe2} label="Turizm" value={healthTourismActive} suffix="aktif" />
          <HeroStat
            icon={Sparkles}
            label="Bekleyen"
            value={pendingCount}
            suffix="onay"
            highlight={pendingCount > 0}
          />
        </div>
      </div>
    </motion.section>
  );
}

function HeroStat({
  icon: Icon,
  label,
  value,
  suffix,
  highlight,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  suffix: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border px-3 py-3 backdrop-blur-sm sm:px-4 ${
        highlight ? "border-amber-400/40 bg-amber-500/20" : "border-white/15 bg-white/10"
      }`}
    >
      <Icon className="mb-2 size-4 text-white/70" aria-hidden />
      <p className="text-2xl font-bold tabular-nums">{value}</p>
      <p className="text-[10px] font-medium uppercase tracking-wide text-white/60">{label}</p>
      <p className="text-xs text-white/50">{suffix}</p>
    </div>
  );
}
