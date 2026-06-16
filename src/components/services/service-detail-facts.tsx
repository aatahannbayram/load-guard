import { Clock, HeartPulse, UserCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Service } from "@/payload-types";

type ServiceDetailFactsProps = {
  service: Service;
};

export async function ServiceDetailFacts({ service }: ServiceDetailFactsProps) {
  const t = await getTranslations("pages.services.detail");

  const facts = [
    service.procedureDuration
      ? { icon: Clock, label: t("procedureDuration"), value: service.procedureDuration }
      : null,
    service.recoveryTime
      ? { icon: HeartPulse, label: t("recoveryTime"), value: service.recoveryTime }
      : null,
    service.candidacy
      ? { icon: UserCheck, label: t("candidacy"), value: service.candidacy }
      : null,
  ].filter(Boolean) as {
    icon: typeof Clock;
    label: string;
    value: string;
  }[];

  if (!facts.length) return null;

  return (
    <section
      className="not-prose mt-10 rounded-[1.25rem] border border-cream-300/80 bg-cream-50 p-6 shadow-soft sm:p-8"
      aria-labelledby="service-detail-facts-heading"
    >
      <h2
        id="service-detail-facts-heading"
        className="font-display text-h3 font-medium text-ink-950"
      >
        {t("heading")}
      </h2>
      <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-800">
              <Icon className="size-5" aria-hidden />
            </span>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                {label}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink-800">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
