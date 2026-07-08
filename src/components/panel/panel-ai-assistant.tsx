"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, ChevronUp, Sparkles, X } from "lucide-react";
import type { AiReportContext } from "@/lib/panel/ai-reports";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function PanelAiAssistant({ context }: { context: AiReportContext }) {
  const [open, setOpen] = useState(false);
  const { reduced } = usePanelMotion();

  return (
    <div className="pointer-events-none fixed bottom-4 left-4 z-[100] sm:bottom-6 lg:left-[calc(var(--panel-sidebar-width,16rem)+1.5rem)]">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="pointer-events-auto mb-3 w-[min(100vw-2rem,340px)] overflow-hidden rounded-2xl border border-panel-500/30 bg-gradient-to-br from-panel-900 via-panel-800 to-black text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-xl bg-white/10">
                  <Bot className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold">Load Guard AI</p>
                  <p className="text-[10px] text-white/60">CRM analysis assistant</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-lg p-1.5 text-white/70 hover:bg-white/10"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-3 p-4">
              <div className="grid grid-cols-2 gap-2 text-center">
                <MiniStat label="Open pipeline value" value={formatUsd(context.openValueUsd)} />
                <MiniStat label="Open deals" value={String(context.openDeals)} />
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="mb-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-accent-400">
                  <Sparkles className="size-3" />
                  Insights
                </p>
                <ul className="space-y-2">
                  {context.insights.map((line, i) => (
                    <li key={i} className="text-xs leading-relaxed text-white/85">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={reduced ? undefined : { scale: 1.04 }}
        whileTap={reduced ? undefined : { scale: 0.98 }}
        className={cn(
          "pointer-events-auto flex cursor-pointer items-center gap-2 rounded-2xl border border-panel-500/40 bg-gradient-to-r from-panel-800 to-panel-900 px-4 py-3 text-sm font-semibold text-white shadow-panel-lg",
          open && "ring-2 ring-accent-500/50",
        )}
        aria-expanded={open}
      >
        <span className="relative flex size-9 items-center justify-center rounded-xl bg-white/15">
          <Bot className="size-5" aria-hidden />
          {!open ? (
            <span className="absolute -right-0.5 -top-0.5 size-2.5 animate-pulse rounded-full bg-emerald-400" />
          ) : null}
        </span>
        <span className="hidden sm:inline">AI Report</span>
        <ChevronUp
          className={cn("size-4 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </motion.button>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/10 px-2 py-2">
      <p className="text-[10px] uppercase text-white/50">{label}</p>
      <p className="text-sm font-bold tabular-nums">{value}</p>
    </div>
  );
}
