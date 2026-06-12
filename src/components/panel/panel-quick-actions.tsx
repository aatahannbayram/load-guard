"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarPlus, ClipboardList, Globe2, CalendarDays } from "lucide-react";
import { motion } from "framer-motion";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

const actions = [
  {
    href: "/panel/booking",
    label: "Yeni randevu ekle",
    description: "Takvimden güne tıklayın",
    icon: CalendarPlus,
    tint: "border-panel-200 bg-gradient-to-br from-panel-50 to-white hover:border-panel-300",
    iconTint: "bg-panel-600 text-white",
  },
  {
    href: "/panel/leads",
    label: "Lead CRM",
    description: "Pipeline & teklif takibi",
    icon: ClipboardList,
    tint: "border-emerald-200 bg-gradient-to-br from-emerald-50 to-white hover:border-emerald-300",
    iconTint: "bg-emerald-600 text-white",
  },
  {
    href: "/panel#calendar",
    label: "Takvim",
    description: "Yoğunluk ve gün detayı",
    icon: CalendarDays,
    tint: "border-sky-200 bg-gradient-to-br from-sky-50 to-white hover:border-sky-300",
    iconTint: "bg-sky-500 text-white",
  },
  {
    href: "/panel/health-tourism",
    label: "Sağlık turizmi",
    description: "Uluslararası koordinasyon",
    icon: Globe2,
    tint: "border-violet-200 bg-gradient-to-br from-violet-50 to-white hover:border-violet-300",
    iconTint: "bg-violet-500 text-white",
  },
] as const;

export function PanelQuickActions() {
  const { container, item, cardHover, reduced } = usePanelMotion();

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
    >
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <motion.div key={action.href + action.label} variants={item} whileHover={cardHover}>
            <Link
              href={action.href}
              className={cn(
                "group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-panel-500/40",
                action.tint,
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={cn(
                    "inline-flex size-10 shrink-0 items-center justify-center rounded-xl shadow-sm",
                    action.iconTint,
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-panel-ink">{action.label}</p>
                  <p className="truncate text-xs text-panel-muted">{action.description}</p>
                </div>
              </div>
              <ArrowUpRight
                className={cn(
                  "size-4 shrink-0 text-panel-muted transition-transform duration-200",
                  !reduced && "group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-panel-600",
                )}
                aria-hidden
              />
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
