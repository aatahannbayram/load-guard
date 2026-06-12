"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { panelLogin, type PanelLoginState } from "@/actions/panel-auth";
import { PANEL_SESSION_DURATION_OPTIONS } from "@/lib/panel/session-duration";
import { cn } from "@/lib/utils";

const initialState: PanelLoginState = { ok: false };

export function PanelLoginForm() {
  const t = useTranslations("panel.login");
  const [state, action, pending] = useActionState(panelLogin, initialState);
  const [remember, setRemember] = useState(false);

  return (
    <form action={action} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-sm font-medium text-panel-ink">
          {t("email")}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={t("emailPlaceholder")}
          className="w-full rounded-xl border border-panel-border/90 bg-cream-50/50 px-3.5 py-2.5 text-sm text-panel-ink transition placeholder:text-panel-muted/60 focus:border-accent-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-500/15"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="block text-sm font-medium text-panel-ink">
          {t("password")}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="••••••••"
          className="w-full rounded-xl border border-panel-border/90 bg-cream-50/50 px-3.5 py-2.5 text-sm text-panel-ink transition placeholder:text-panel-muted/60 focus:border-accent-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-500/15"
        />
      </div>

      <div className="rounded-xl border border-panel-border/80 bg-panel-50/60 px-3.5 py-3">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="remember"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-panel-border text-accent-600 focus:ring-accent-500/25"
          />
          <span>
            <span className="block text-sm font-medium text-panel-ink">{t("rememberMe")}</span>
            <span className="mt-0.5 block text-xs leading-relaxed text-panel-muted">
              {remember ? t("rememberHintExtended") : t("rememberHintDefault")}
            </span>
          </span>
        </label>

        <div
          className={cn(
            "mt-3 grid transition-all",
            remember ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <label htmlFor="sessionDuration" className="block text-xs font-medium text-panel-ink">
              {t("sessionDuration")}
            </label>
            <select
              id="sessionDuration"
              name="sessionDuration"
              defaultValue="7d"
              disabled={!remember}
              className="mt-1.5 w-full cursor-pointer rounded-xl border border-panel-border/90 bg-white px-3 py-2 text-sm text-panel-ink focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-500/15 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {PANEL_SESSION_DURATION_OPTIONS.map((value) => (
                <option key={value} value={value}>
                  {t(`sessionDurationOptions.${value}`)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {state.messageKey ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {t(`errors.${state.messageKey}`)}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="w-full cursor-pointer rounded-xl bg-accent-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgb(232_85_78_/_0.28)] transition hover:bg-accent-700 disabled:opacity-70"
      >
        {pending ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
