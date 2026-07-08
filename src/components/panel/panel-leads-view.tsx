"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { PanelDrawer } from "@/components/panel/panel-drawer";
import { updateDealStage } from "@/actions/crm";
import type { DealRow } from "@/lib/panel/leads";
import type { DealStage } from "@/lib/panel/crm-data";

const ALL_STAGES: DealStage[] = [
  "inquiry",
  "qualified",
  "sample_quote",
  "negotiation",
  "won",
  "lost",
];

export function PanelLeadsView({ deals }: { deals: DealRow[] }) {
  const t = useTranslations("panel.leads");
  const tStage = useTranslations("panel.dashboard.stage");
  const [active, setActive] = useState<DealRow | null>(null);
  const [stage, setStage] = useState<DealStage>("inquiry");
  const [isPending, startTransition] = useTransition();
  const [rows, setRows] = useState(deals);

  const openDeal = (deal: DealRow) => {
    setActive(deal);
    setStage(deal.stage);
  };

  const save = () => {
    if (!active) return;
    startTransition(async () => {
      const result = await updateDealStage(active.id, stage);
      if (result.ok) {
        setRows((prev) => prev.filter((d) => d.id !== active.id || stage === "inquiry"));
        setActive(null);
      }
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-h1 font-medium text-ink-950">{t("title")}</h1>
        <p className="mt-2 text-sm text-ink-500">{t("subtitle")}</p>
      </div>

      {rows.length > 0 ? (
        <div className="overflow-hidden rounded-card border border-cream-300/90 bg-cream-50/95 shadow-soft">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-cream-300 bg-cream-100/70 text-left text-xs font-semibold uppercase tracking-wide text-ink-500">
                <th className="px-4 py-3">{t("colCompany")}</th>
                <th className="px-4 py-3">{t("colContact")}</th>
                <th className="px-4 py-3 text-right">{t("colValue")}</th>
                <th className="px-4 py-3 text-right">{t("colContainers")}</th>
                <th className="px-4 py-3">{t("colSource")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((deal) => (
                <tr
                  key={deal.id}
                  onClick={() => openDeal(deal)}
                  className="cursor-pointer border-b border-cream-200 transition-colors last:border-0 hover:bg-primary-50/60"
                >
                  <td className="px-4 py-3 font-medium text-ink-950">{deal.companyLabel}</td>
                  <td className="px-4 py-3 text-ink-600">{deal.contactLabel ?? "—"}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-ink-700">
                    {deal.valueUsd != null ? `$${deal.valueUsd.toLocaleString()}` : "—"}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-ink-700">
                    {deal.containerCount ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-ink-500">{deal.source ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="rounded-card border border-cream-300/90 bg-cream-50/95 p-6 text-center text-sm text-ink-500 shadow-soft">
          {t("empty")}
        </p>
      )}

      <PanelDrawer
        open={active !== null}
        onClose={() => setActive(null)}
        title={active?.companyLabel ?? ""}
        subtitle={active?.title}
      >
        {active ? (
          <div className="space-y-5">
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="font-medium text-panel-muted">{t("colContact")}</dt>
                <dd className="mt-0.5 text-panel-ink">{active.contactLabel ?? "—"}</dd>
              </div>
              <div>
                <dt className="font-medium text-panel-muted">{t("colValue")}</dt>
                <dd className="mt-0.5 text-panel-ink">
                  {active.valueUsd != null ? `$${active.valueUsd.toLocaleString()}` : "—"}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-panel-muted">{t("colContainers")}</dt>
                <dd className="mt-0.5 text-panel-ink">{active.containerCount ?? "—"}</dd>
              </div>
              <div>
                <dt className="font-medium text-panel-muted">{t("colSource")}</dt>
                <dd className="mt-0.5 text-panel-ink">{active.source ?? "—"}</dd>
              </div>
            </dl>

            <div>
              <label className="text-sm font-medium text-panel-ink" htmlFor="stage-select">
                {t("stageLabel")}
              </label>
              <select
                id="stage-select"
                value={stage}
                onChange={(e) => setStage(e.target.value as DealStage)}
                className="panel-input mt-1.5 w-full"
              >
                {ALL_STAGES.map((s) => (
                  <option key={s} value={s}>
                    {tStage(s)}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={save}
              disabled={isPending}
              className="w-full rounded-xl bg-accent-500 px-4 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400 disabled:opacity-60"
            >
              {isPending ? t("saving") : t("save")}
            </button>
          </div>
        ) : null}
      </PanelDrawer>
    </div>
  );
}
