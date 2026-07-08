"use client";

import { useMemo, useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { createActivity, toggleActivityDone } from "@/actions/crm";
import type { Activity, Company } from "@/payload-types";

function companyLabel(activity: Activity): string {
  if (activity.company && typeof activity.company !== "number") return activity.company.name;
  if (activity.deal && typeof activity.deal !== "number") {
    const c = activity.deal.company;
    return c && typeof c !== "number" ? c.name : "—";
  }
  return "—";
}

type Filter = "pending" | "done" | "all";

export function PanelActivitiesView({
  activities,
  companies,
}: {
  activities: Activity[];
  companies: Company[];
}) {
  const t = useTranslations("panel.activities");
  const [filter, setFilter] = useState<Filter>("pending");
  const [items, setItems] = useState(activities);
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState({ companyId: "", type: "note", content: "", followUpDate: "" });

  const visible = useMemo(() => {
    const sorted = [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (filter === "all") return sorted;
    return sorted.filter((a) => (filter === "done" ? a.isDone : !a.isDone));
  }, [items, filter]);

  const toggle = (activity: Activity) => {
    const next = !activity.isDone;
    setItems((prev) => prev.map((a) => (a.id === activity.id ? { ...a, isDone: next } : a)));
    startTransition(async () => {
      await toggleActivityDone(activity.id, next);
    });
  };

  const submit = () => {
    if (!form.content.trim()) return;
    startTransition(async () => {
      await createActivity({
        companyId: form.companyId ? Number(form.companyId) : undefined,
        type: form.type,
        content: form.content,
        followUpDate: form.followUpDate || undefined,
      });
      setForm({ companyId: "", type: "note", content: "", followUpDate: "" });
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-h1 font-medium text-ink-950">{t("title")}</h1>
        <p className="mt-2 text-sm text-ink-500">{t("subtitle")}</p>
      </div>

      <div className="rounded-card border border-cream-300/90 bg-cream-50/95 p-4 shadow-soft">
        <div className="grid gap-2 sm:grid-cols-2">
          <select
            value={form.companyId}
            onChange={(e) => setForm((f) => ({ ...f, companyId: e.target.value }))}
            className="panel-input"
          >
            <option value="">{t("noCompany")}</option>
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            value={form.type}
            onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
            className="panel-input"
          >
            <option value="note">{t("typeNote")}</option>
            <option value="call">{t("typeCall")}</option>
            <option value="email">{t("typeEmail")}</option>
            <option value="meeting">{t("typeMeeting")}</option>
          </select>
        </div>
        <textarea
          value={form.content}
          onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
          placeholder={t("contentPlaceholder")}
          className="panel-input mt-2 min-h-20 w-full"
        />
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <input
            type="date"
            value={form.followUpDate}
            onChange={(e) => setForm((f) => ({ ...f, followUpDate: e.target.value }))}
            className="panel-input"
          />
          <button
            type="button"
            onClick={submit}
            disabled={isPending}
            className="rounded-lg bg-accent-500 px-4 py-2 text-sm font-semibold text-ink-950 hover:bg-accent-400 disabled:opacity-60"
          >
            {t("add")}
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        {(["pending", "done", "all"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              filter === f
                ? "bg-primary-800 text-white"
                : "border border-cream-300 bg-cream-50 text-ink-600 hover:bg-cream-200"
            }`}
          >
            {t(`filter.${f}`)}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <ul className="space-y-2">
          {visible.map((activity) => (
            <li
              key={activity.id}
              className="flex items-start gap-3 rounded-xl border border-cream-300/90 bg-cream-50/95 p-4 shadow-soft"
            >
              <input
                type="checkbox"
                checked={Boolean(activity.isDone)}
                onChange={() => toggle(activity)}
                className="mt-1 size-4 shrink-0 rounded border-cream-300 text-primary-600 focus:ring-primary-500/40"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-ink-500">
                  <span className="font-semibold text-ink-700">{companyLabel(activity)}</span>
                  <span>·</span>
                  <span className="uppercase tracking-wide">{t(`typeShort.${activity.type ?? "note"}`)}</span>
                  {activity.followUpDate ? (
                    <>
                      <span>·</span>
                      <span>{new Date(activity.followUpDate).toLocaleDateString()}</span>
                    </>
                  ) : null}
                </div>
                <p className={`mt-1 text-sm ${activity.isDone ? "text-ink-400 line-through" : "text-ink-900"}`}>
                  {activity.content}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-card border border-cream-300/90 bg-cream-50/95 p-6 text-center text-sm text-ink-500 shadow-soft">
          {t("empty")}
        </p>
      )}
    </div>
  );
}
