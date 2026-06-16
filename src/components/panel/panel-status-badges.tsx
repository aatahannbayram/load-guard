import type { CarePhase, RecentRequest } from "@/lib/panel/dashboard";
import { phaseLabels } from "@/lib/panel/clinical-cycle";
import { cn } from "@/lib/utils";

const statusStyles: Record<RecentRequest["status"], string> = {
  new: "bg-sky-100 text-sky-800",
  confirmed: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-rose-100 text-rose-800",
};

const statusLabels: Record<RecentRequest["status"], string> = {
  new: "Yeni",
  confirmed: "Onaylandı",
  cancelled: "İptal",
};

const phaseStyles: Record<CarePhase, string> = {
  intake: "bg-violet-100 text-violet-800",
  "pre-op": "bg-amber-100 text-amber-800",
  operation: "bg-rose-100 text-rose-800",
  "post-op": "bg-teal-100 text-teal-800",
  "follow-up": "bg-blue-100 text-blue-800",
  completed: "bg-panel-100 text-panel-700",
};

export function PanelStatusBadge({ status }: { status: RecentRequest["status"] }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide",
        statusStyles[status],
      )}
    >
      {statusLabels[status]}
    </span>
  );
}

export function PanelPhaseBadge({ phase }: { phase?: CarePhase | null }) {
  if (!phase) return null;
  return (
    <span
      className={cn(
        "inline-flex rounded-md px-1.5 py-0.5 text-[10px] font-semibold",
        phaseStyles[phase],
      )}
    >
      {phaseLabels[phase]}
    </span>
  );
}

export function PanelTypeBadge({ type }: { type: RecentRequest["type"] }) {
  return (
    <span className="inline-flex rounded-md bg-panel-100 px-1.5 py-0.5 text-[10px] font-medium text-panel-700">
      {type === "health-tourism" ? "Turizm" : "Randevu"}
    </span>
  );
}

export const phaseDotColors: Record<CarePhase, string> = {
  intake: "bg-violet-500",
  "pre-op": "bg-amber-500",
  operation: "bg-rose-500",
  "post-op": "bg-teal-500",
  "follow-up": "bg-blue-500",
  completed: "bg-panel-400",
};
