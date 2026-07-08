"use client";

import { useMemo, useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { Building2, Container, Loader2, User } from "lucide-react";
import { updateDealStage } from "@/actions/crm";
import { DEAL_STAGES, type DealStage } from "@/lib/panel/deal-stages";
import type { DealRow, DealsPipeline } from "@/lib/panel/leads";
import { cn } from "@/lib/utils";

const STAGE_ACCENTS: Record<DealStage, string> = {
  inquiry: "border-t-panel-400",
  qualified: "border-t-blue-400",
  sample_quote: "border-t-accent-500",
  negotiation: "border-t-purple-400",
  won: "border-t-emerald-400",
  lost: "border-t-red-400",
};

const STAGE_DOT: Record<DealStage, string> = {
  inquiry: "bg-panel-400",
  qualified: "bg-blue-400",
  sample_quote: "bg-accent-500",
  negotiation: "bg-purple-400",
  won: "bg-emerald-400",
  lost: "bg-red-400",
};

function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function daysSince(iso: string) {
  const ms = Date.now() - new Date(iso).getTime();
  return Math.max(0, Math.floor(ms / (1000 * 60 * 60 * 24)));
}

function DealCard({
  deal,
  isMoving,
  dragging,
}: {
  deal: DealRow;
  isMoving: boolean;
  dragging?: boolean;
}) {
  const t = useTranslations("panel.pipeline");
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `deal-${deal.id}`,
    data: { deal },
  });
  const days = daysSince(deal.createdAt);

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={
        transform
          ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
          : undefined
      }
      className={cn(
        "group cursor-grab touch-none rounded-xl border border-panel-border bg-panel-surface p-3 shadow-sm transition-all active:cursor-grabbing",
        "hover:-translate-y-0.5 hover:border-accent-400 hover:shadow-panel",
        isDragging && "opacity-0",
        dragging && "rotate-2 shadow-panel-lg ring-2 ring-accent-500",
        isMoving && "pointer-events-none opacity-60",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 truncate text-sm font-semibold text-panel-ink">
            <Building2 className="size-3.5 shrink-0 text-panel-400" aria-hidden />
            {deal.companyLabel}
          </p>
          <p className="mt-0.5 truncate text-xs text-panel-muted">{deal.title}</p>
        </div>
        {isMoving ? (
          <Loader2 className="size-3.5 shrink-0 animate-spin text-accent-500" aria-hidden />
        ) : null}
      </div>

      <p className="mt-2 flex items-center gap-1.5 truncate text-xs text-panel-muted">
        <User className="size-3.5 shrink-0" aria-hidden />
        {deal.contactLabel || t("noContact")}
      </p>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center rounded-full bg-panel-100 px-2 py-0.5 text-[11px] font-semibold text-panel-700">
          {deal.valueUsd != null ? formatUsd(deal.valueUsd) : t("noValue")}
        </span>
        {deal.containerCount != null ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-panel-50 px-2 py-0.5 text-[11px] font-medium text-panel-muted">
            <Container className="size-3" aria-hidden />
            {deal.containerCount}
          </span>
        ) : null}
        {deal.incoterm ? (
          <span className="inline-flex items-center rounded-full bg-panel-50 px-2 py-0.5 text-[11px] font-medium text-panel-muted">
            {deal.incoterm}
          </span>
        ) : null}
        {deal.marginUsd != null ? (
          <span
            className={cn(
              "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold",
              deal.marginUsd >= 0 ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700",
            )}
          >
            {t("margin")}: {formatUsd(deal.marginUsd)}
          </span>
        ) : null}
      </div>

      <p className="mt-2 text-[11px] text-panel-muted/80">
        {days === 0 ? t("addedToday") : t("daysInStage", { count: days })}
      </p>
    </div>
  );
}

function StageColumn({
  stage,
  deals,
  movingId,
  isOver,
}: {
  stage: DealStage;
  deals: DealRow[];
  movingId: number | null;
  isOver: boolean;
}) {
  const tStage = useTranslations("panel.dashboard.stage");
  const t = useTranslations("panel.pipeline");
  const { setNodeRef } = useDroppable({ id: `stage-${stage}` });
  const total = deals.reduce((sum, d) => sum + (d.valueUsd ?? 0), 0);

  return (
    <div className="w-72 shrink-0">
      <div
        className={cn(
          "rounded-t-xl border-t-4 bg-panel-surface px-3 py-2.5",
          STAGE_ACCENTS[stage],
        )}
      >
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-panel-ink">
            <span className={cn("size-1.5 rounded-full", STAGE_DOT[stage])} />
            {tStage(stage)}
          </p>
          <span className="rounded-full bg-panel-100 px-1.5 py-0.5 text-[11px] font-semibold text-panel-700">
            {deals.length}
          </span>
        </div>
        {total > 0 ? (
          <p className="mt-1 text-[11px] text-panel-muted">
            {t("totalValue")}: <span className="font-semibold text-panel-ink">{formatUsd(total)}</span>
          </p>
        ) : null}
      </div>
      <div
        ref={setNodeRef}
        className={cn(
          "min-h-[8rem] space-y-2 rounded-b-xl border-2 border-dashed border-transparent bg-panel-bg p-2 transition-colors",
          isOver && "border-accent-400 bg-accent-500/5",
        )}
      >
        {deals.map((deal) => (
          <DealCard key={deal.id} deal={deal} isMoving={movingId === deal.id} />
        ))}
        {deals.length === 0 ? (
          <p
            className={cn(
              "px-2 py-4 text-center text-xs text-panel-muted transition-opacity",
              isOver ? "opacity-0" : "opacity-100",
            )}
          >
            {t("empty")}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function PanelPipelineView({ pipeline }: { pipeline: DealsPipeline }) {
  const t = useTranslations("panel.pipeline");
  const [data, setData] = useState(pipeline);
  const [activeDeal, setActiveDeal] = useState<DealRow | null>(null);
  const [overStage, setOverStage] = useState<DealStage | null>(null);
  const [movingId, setMovingId] = useState<number | null>(null);
  const [, startTransition] = useTransition();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  const totalPipelineValue = useMemo(
    () =>
      Object.values(data)
        .flat()
        .filter((d) => d.stage !== "won" && d.stage !== "lost")
        .reduce((sum, d) => sum + (d.valueUsd ?? 0), 0),
    [data],
  );

  const moveDeal = (deal: DealRow, nextStage: DealStage) => {
    if (nextStage === deal.stage) return;
    setData((prev) => {
      const next: DealsPipeline = { ...prev };
      next[deal.stage] = next[deal.stage].filter((d) => d.id !== deal.id);
      next[nextStage] = [{ ...deal, stage: nextStage }, ...next[nextStage]];
      return next;
    });
    setMovingId(deal.id);
    startTransition(async () => {
      await updateDealStage(deal.id, nextStage);
      setMovingId(null);
    });
  };

  const onDragStart = (event: DragStartEvent) => {
    const deal = event.active.data.current?.deal as DealRow | undefined;
    setActiveDeal(deal ?? null);
  };

  const onDragOver = (event: DragOverEvent) => {
    const overId = event.over?.id as string | undefined;
    if (!overId) {
      setOverStage(null);
      return;
    }
    setOverStage(overId.replace("stage-", "") as DealStage);
  };

  const onDragEnd = (event: DragEndEvent) => {
    const deal = event.active.data.current?.deal as DealRow | undefined;
    const overId = event.over?.id as string | undefined;
    setActiveDeal(null);
    setOverStage(null);
    if (!deal || !overId) return;
    const nextStage = overId.replace("stage-", "") as DealStage;
    if (DEAL_STAGES.includes(nextStage)) moveDeal(deal, nextStage);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-h1 font-medium text-ink-950">{t("title")}</h1>
          <p className="mt-2 text-sm text-ink-500">{t("subtitle")}</p>
        </div>
        {totalPipelineValue > 0 ? (
          <div className="rounded-xl border border-panel-border bg-panel-surface px-4 py-2.5 text-right shadow-sm">
            <p className="text-[11px] uppercase tracking-wide text-panel-muted">
              {t("totalValue")}
            </p>
            <p className="text-lg font-semibold text-panel-ink">{formatUsd(totalPipelineValue)}</p>
          </div>
        ) : null}
      </div>

      <DndContext
        id="pipeline-board"
        sensors={sensors}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragEnd={onDragEnd}
      >
        <div className="flex gap-4 overflow-x-auto pb-4">
          {DEAL_STAGES.map((stage) => (
            <StageColumn
              key={stage}
              stage={stage}
              deals={data[stage]}
              movingId={movingId}
              isOver={overStage === stage}
            />
          ))}
        </div>

        <DragOverlay>
          {activeDeal ? <DealCard deal={activeDeal} isMoving={false} dragging /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
