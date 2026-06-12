"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { AlertCircle, Flame, Plus, Users } from "lucide-react";
import { updateLeadStage } from "@/actions/panel-requests";
import { RequestDetailDrawer } from "@/components/panel/request-detail-drawer";
import { PanelContactActions } from "@/components/panel/panel-contact-actions";
import { ManualLeadDrawer } from "@/components/panel/manual-lead-drawer";
import type { LeadCard, LeadsPipeline } from "@/lib/panel/lead-pipeline";
import { leadStageLabels, leadStageOrder, type LeadStage } from "@/lib/panel/finance";
import { formatMoney } from "@/lib/panel/finance";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import type { RecentRequest } from "@/lib/panel/dashboard";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

export function PanelLeadsView({
  pipeline,
  doctors,
  services,
}: {
  pipeline: LeadsPipeline;
  doctors: PanelFormOption[];
  services: PanelFormOption[];
}) {
  const { fadeIn } = usePanelMotion();
  const [selected, setSelected] = useState<RecentRequest | null>(null);
  const [manualOpen, setManualOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const onMoveStage = (lead: LeadCard, stage: LeadStage) => {
    const collection =
      lead.type === "health-tourism" ? "health-tourism-requests" : "appointments";
    startTransition(async () => {
      await updateLeadStage({ collection, id: lead.collectionId, leadStage: stage });
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-panel-ink sm:text-3xl">
            Lead yönetimi
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-panel-muted">
            Web formu otomatik kayıt · panelden manuel ekleme · ara / WhatsApp / e-posta
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setManualOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-panel-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-panel-700"
          >
            <Plus className="size-4" />
            Yeni lead ekle
          </button>
          <Link
            href="/panel/revenue"
            className="inline-flex items-center gap-1 rounded-xl border border-panel-border px-4 py-2.5 text-sm font-semibold text-panel-ink hover:bg-panel-50"
          >
            Gelir özeti →
          </Link>
        </div>
      </div>

      {(pipeline.overdueFollowUps.length > 0 || pipeline.highPriority.length > 0) && (
        <div className="grid gap-3 sm:grid-cols-2">
          {pipeline.overdueFollowUps.length > 0 ? (
            <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              <div>
                <p className="font-semibold">{pipeline.overdueFollowUps.length} gecikmiş takip</p>
                <p className="text-xs opacity-80">Takip tarihi geçmiş lead&apos;ler</p>
              </div>
            </div>
          ) : null}
          {pipeline.highPriority.length > 0 ? (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">
              <Flame className="mt-0.5 size-4 shrink-0" />
              <div>
                <p className="font-semibold">{pipeline.highPriority.length} yüksek öncelik</p>
                <p className="text-xs opacity-80">Hızlı geri dönüş gerektirir</p>
              </div>
            </div>
          ) : null}
        </div>
      )}

      <motion.div
        {...fadeIn}
        className="flex gap-3 overflow-x-auto pb-2"
      >
        {leadStageOrder
          .filter((s) => s !== "lost")
          .map((stage) => (
            <div
              key={stage}
              className="flex w-[min(100%,280px)] shrink-0 flex-col rounded-xl border border-panel-border bg-panel-surface"
            >
              <div className="border-b border-panel-border px-3 py-2.5">
                <p className="text-xs font-bold uppercase tracking-wide text-panel-muted">
                  {leadStageLabels[stage]}
                </p>
                <p className="text-lg font-semibold tabular-nums text-panel-ink">
                  {pipeline.stages[stage]?.length ?? 0}
                </p>
              </div>
              <ul className="flex max-h-[28rem] flex-col gap-2 overflow-y-auto p-2">
                {(pipeline.stages[stage] ?? []).map((lead) => (
                  <li key={lead.id}>
                    <LeadCardItem
                      lead={lead}
                      pending={pending}
                      onOpen={() => setSelected(lead)}
                      onMove={onMoveStage}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </motion.div>

      <div className="flex items-start gap-2 rounded-xl border border-panel-border bg-panel-50 p-4 text-xs text-panel-700">
        <Users className="mt-0.5 size-4 shrink-0 text-panel-600" />
        <p>
          Sağlık turizmi lead&apos;leri için: teklif gönderildikten sonra transfer/otel maliyetini
          &quot;Diğer giderler&quot; alanına girin; net marj otomatik hesaplanır.
        </p>
      </div>

      <RequestDetailDrawer
        request={selected}
        doctors={doctors}
        onClose={() => setSelected(null)}
        showClinicalForm
      />

      <ManualLeadDrawer
        open={manualOpen}
        onClose={() => setManualOpen(false)}
        services={services}
      />
    </div>
  );
}

function LeadCardItem({
  lead,
  pending,
  onOpen,
  onMove,
}: {
  lead: LeadCard;
  pending: boolean;
  onOpen: () => void;
  onMove: (lead: LeadCard, stage: LeadStage) => void;
}) {
  return (
    <article className="rounded-lg border border-panel-border bg-white p-2.5 shadow-sm">
      <button
        type="button"
        onClick={onOpen}
        className="w-full cursor-pointer text-left"
      >
        <p className="text-sm font-semibold text-panel-ink">{lead.name}</p>
        <p className="text-[11px] text-panel-muted">
          {lead.type === "health-tourism" ? "🌍 Turizm" : "📅 Randevu"}
          {lead.country ? ` · ${lead.country}` : ""}
        </p>
        {lead.quotedPrice ? (
          <p className="mt-1 text-xs font-medium text-emerald-700">
            {formatMoney(lead.clinicRevenue, lead.currency ?? "eur")} net
          </p>
        ) : null}
      </button>
      <PanelContactActions
        phone={lead.phone}
        email={lead.email}
        name={lead.name}
        request={lead}
        size="sm"
        className="mt-2"
      />
      <select
        disabled={pending}
        value={lead.leadStage ?? "inquiry"}
        onChange={(e) => onMove(lead, e.target.value as LeadStage)}
        className={cn(
          "panel-input mt-2 w-full py-1 text-[11px]",
          lead.leadPriority === "high" && "border-rose-300",
        )}
      >
        {leadStageOrder.map((s) => (
          <option key={s} value={s}>
            → {leadStageLabels[s]}
          </option>
        ))}
      </select>
    </article>
  );
}
