import { Download } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Setting } from "@/payload-types";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/home/section-intro";

type ExportInfoSectionProps = {
  settings: Setting | null;
};

export async function ExportInfoSection({ settings }: ExportInfoSectionProps) {
  const t = await getTranslations("home.exportInfo");
  const info = settings?.exportInfo;
  const catalogUrl =
    info?.catalog && typeof info.catalog === "object" ? info.catalog.url : null;

  const stats = [
    info?.moq ? { label: t("moqLabel"), value: info.moq } : null,
    info?.leadTime ? { label: t("leadTimeLabel"), value: info.leadTime } : null,
    info?.incoterms?.length
      ? { label: t("incotermsLabel"), value: info.incoterms.join(" / ") }
      : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  return (
    <section className="border-t border-cream-300/80 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionIntro eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        </Reveal>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-stretch">
          {stats.length > 0 ? (
            <Reveal className="lg:flex-1">
              <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[1.25rem] border border-cream-300 bg-cream-50 p-6 shadow-soft"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-display text-h3 font-semibold text-primary-800">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          ) : null}

          <Reveal delay={0.05} className="lg:w-80 lg:shrink-0">
            <div className="flex h-full flex-col justify-between gap-5 rounded-[1.25rem] border border-cream-300 bg-cream-50 p-6 shadow-soft">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                  {t("specsLabel")}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{t("specsCopy")}</p>
              </div>
              <div className="flex flex-col gap-2.5">
                <Link
                  href="/products"
                  className="text-sm font-semibold text-primary-700 hover:text-primary-800"
                >
                  {t("specsLink")} →
                </Link>
                {catalogUrl ? (
                  <a
                    href={catalogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent-700 hover:text-accent-800"
                  >
                    <Download className="size-4" aria-hidden />
                    {t("catalogLink")}
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
