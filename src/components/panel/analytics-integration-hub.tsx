"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, ExternalLink, Link2, Loader2 } from "lucide-react";
import { saveAnalyticsIntegrations } from "@/actions/panel-analytics";
import type { AnalyticsIntegration, AnalyticsIntegrationsInput } from "@/lib/analytics/types";
import { cn } from "@/lib/utils";

const statusStyles = {
  connected: "bg-emerald-100 text-emerald-800 border-emerald-200",
  configured: "bg-sky-100 text-sky-800 border-sky-200",
  disconnected: "bg-slate-100 text-slate-600 border-slate-200",
} as const;

const statusLabels = {
  connected: "Canlı",
  configured: "Yapılandırıldı",
  disconnected: "Bağlı değil",
} as const;

export function AnalyticsIntegrationHub({
  integrations,
  initialValues,
  canEdit,
}: {
  integrations: AnalyticsIntegration[];
  initialValues: AnalyticsIntegrationsInput;
  canEdit: boolean;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {integrations.map((item) => (
          <IntegrationCard key={item.id} integration={item} />
        ))}
      </div>

      {canEdit ? (
        <IntegrationsForm initialValues={initialValues} />
      ) : (
        <p className="text-xs text-panel-muted">
          Entegrasyon kimliklerini düzenlemek için yönetici hesabı gerekir.
        </p>
      )}
    </div>
  );
}

function IntegrationCard({ integration }: { integration: AnalyticsIntegration }) {
  return (
    <article className="panel-card flex h-full flex-col p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-panel-ink">{integration.label}</h3>
          <p className="mt-1 text-xs leading-relaxed text-panel-muted">
            {integration.description}
          </p>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
            statusStyles[integration.status],
          )}
        >
          {statusLabels[integration.status]}
        </span>
      </div>

      {integration.configuredValue ? (
        <p className="mt-3 font-mono text-xs text-panel-700">{integration.configuredValue}</p>
      ) : (
        <p className="mt-3 text-xs text-panel-muted">Kimlik henüz girilmedi</p>
      )}

      <ol className="mt-3 flex-1 space-y-1.5 text-xs text-panel-muted">
        {integration.setupSteps.slice(0, 2).map((step) => (
          <li key={step} className="flex gap-2">
            <span className="text-panel-400">•</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <div className="mt-4 flex flex-wrap gap-2">
        {integration.dashboardUrl ? (
          <a
            href={integration.dashboardUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-panel-border px-2.5 py-1.5 text-xs font-medium text-panel-ink hover:bg-panel-50"
          >
            <ExternalLink className="size-3.5" />
            Panel
          </a>
        ) : null}
        <a
          href={integration.docsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-panel-600 hover:bg-panel-50"
        >
          Dokümantasyon
        </a>
      </div>
    </article>
  );
}

function IntegrationsForm({ initialValues }: { initialValues: AnalyticsIntegrationsInput }) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState(false);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await saveAnalyticsIntegrations({
        ga4MeasurementId: form.get("ga4MeasurementId")?.toString(),
        gtmContainerId: form.get("gtmContainerId")?.toString(),
        googleAdsCustomerId: form.get("googleAdsCustomerId")?.toString(),
        metaPixelId: form.get("metaPixelId")?.toString(),
        searchConsoleProperty: form.get("searchConsoleProperty")?.toString(),
      });
      setError(!result.ok);
      setMessage(result.message ?? (result.ok ? "Kaydedildi." : "Kaydedilemedi."));
    });
  };

  return (
    <section className="panel-card-lg p-4 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Link2 className="size-5 text-panel-600" aria-hidden />
        <div>
          <h2 className="text-lg font-semibold text-panel-ink">Entegrasyon kimlikleri</h2>
          <p className="text-sm text-panel-muted">
            Measurement ID ve pixel kimlikleri burada; API secret&apos;ları .env dosyasında kalır.
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
        <Field
          name="ga4MeasurementId"
          label="GA4 Measurement ID"
          placeholder="G-XXXXXXXXXX"
          defaultValue={initialValues.ga4MeasurementId}
        />
        <Field
          name="gtmContainerId"
          label="GTM Container ID"
          placeholder="GTM-XXXXXXX"
          defaultValue={initialValues.gtmContainerId}
        />
        <Field
          name="googleAdsCustomerId"
          label="Google Ads Customer ID"
          placeholder="123-456-7890"
          defaultValue={initialValues.googleAdsCustomerId}
        />
        <Field
          name="metaPixelId"
          label="Meta Pixel ID"
          placeholder="123456789012345"
          defaultValue={initialValues.metaPixelId}
        />
        <Field
          name="searchConsoleProperty"
          label="Search Console property URL"
          placeholder="https://loadguardsolutions.com/"
          defaultValue={initialValues.searchConsoleProperty}
          className="sm:col-span-2"
        />

        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-accent-500 px-4 py-2.5 text-sm font-semibold text-ink-950 hover:bg-accent-400 disabled:opacity-60"
          >
            {pending ? <Loader2 className="size-4 animate-spin" /> : null}
            Kaydet
          </button>
          {message ? (
            <p
              className={cn(
                "inline-flex items-center gap-1.5 text-sm",
                error ? "text-rose-700" : "text-emerald-700",
              )}
            >
              {!error ? <CheckCircle2 className="size-4" /> : null}
              {message}
            </p>
          ) : null}
        </div>
      </form>
    </section>
  );
}

function Field({
  name,
  label,
  placeholder,
  defaultValue,
  className,
}: {
  name: string;
  label: string;
  placeholder: string;
  defaultValue?: string;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-xs font-medium text-panel-muted">{label}</span>
      <input
        name={name}
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        className="panel-input w-full font-mono text-sm"
      />
    </label>
  );
}
