import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { ArrowRight, Eye, MapPin, Phone } from "lucide-react";

/**
 * STAGE 1 — Design-system preview page.
 * Temporary: replaced by the real homepage in Stage 3.
 */

const primaryScale = [
  ["50", "#EEF6F5"],
  ["100", "#D8EBE9"],
  ["200", "#B2D6D3"],
  ["300", "#84BCB8"],
  ["400", "#4F9C97"],
  ["500", "#2A7C77"],
  ["600", "#196A67"],
  ["700", "#0E5B5B"],
  ["800", "#0A4646"],
  ["900", "#073333"],
] as const;

const accentScale = [
  ["50", "#FDF3F0"],
  ["100", "#FAE4DD"],
  ["200", "#F4C9BD"],
  ["300", "#EEAD9A"],
  ["400", "#E8927C"],
  ["500", "#DD7259"],
  ["600", "#C9573D"],
  ["700", "#A84430"],
  ["800", "#873828"],
  ["900", "#6E3024"],
] as const;

export default async function DesignPreviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <main className="min-h-screen">
      {/* Top bar: brand + language switcher */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary-700 text-cream-50">
            <Eye className="size-5" strokeWidth={1.75} />
          </span>
          <div className="leading-tight">
            <p className="font-display text-lg font-semibold text-ink-950">
              {t("common.brand")}
            </p>
            <p className="text-[11px] tracking-wide text-ink-500 uppercase">
              {t("common.tagline")}
            </p>
          </div>
        </div>
        <nav className="flex items-center gap-1 rounded-full border border-cream-300 bg-cream-50 p-1 text-sm">
          {routing.locales.map((l: Locale) => (
            <Link
              key={l}
              href="/"
              locale={l}
              className={
                l === locale
                  ? "rounded-full bg-primary-700 px-3 py-1 text-cream-50"
                  : "rounded-full px-3 py-1 text-ink-500 hover:text-ink-950"
              }
            >
              {l.toUpperCase()}
            </Link>
          ))}
        </nav>
      </header>

      {/* Mini hero sample — asymmetric editorial layout */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 lg:grid-cols-[7fr_5fr] lg:py-20">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm text-primary-800">
            <MapPin className="size-3.5" />
            {t("common.trustLine")}
          </p>
          <h1 className="font-display text-display font-medium text-ink-950">
            {t("hero.titleStart")}{" "}
            <em className="text-accent-500 italic underline decoration-accent-300 decoration-4 underline-offset-8">
              {t("hero.titleAccent")}
            </em>{" "}
            {t("hero.titleEnd")}
          </h1>
          <p className="mt-6 max-w-xl text-lead text-ink-500">
            {t("hero.subtitle")}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button className="inline-flex items-center gap-2 rounded-md bg-primary-700 px-6 py-3.5 font-medium text-cream-50 shadow-soft transition-colors hover:bg-primary-800">
              {t("common.bookAppointment")}
              <ArrowRight className="size-4" />
            </button>
            <button className="inline-flex items-center gap-2 rounded-md border border-ink-950/15 bg-transparent px-6 py-3.5 font-medium text-ink-950 transition-colors hover:bg-cream-200">
              {t("common.ourServices")}
            </button>
            <a
              href="tel:+35542337777"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary-700 hover:text-primary-900"
            >
              <Phone className="size-4" />
              {t("footer.phone")}
            </a>
          </div>
        </div>

        {/* Card sample with layered shadow + organic crop placeholder */}
        <div className="relative">
          <div className="absolute -top-4 -left-4 size-full rounded-[2rem_1rem_2rem_1rem] bg-accent-200/60" />
          <div className="relative flex aspect-[5/6] items-end overflow-hidden rounded-[2rem_1rem_2rem_1rem] bg-primary-800 shadow-card">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,_#196A67_0%,_transparent_60%)]" />
            <div className="relative p-7 text-cream-50">
              <p className="font-display text-h3 font-medium">
                Dr. Rubin Topi
              </p>
              <p className="mt-1 text-sm text-primary-200">
                Ophthalmologist — 13+ {locale === "tr" ? "yıl" : locale === "sq" ? "vite" : "years"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Token reference */}
      <section className="border-t border-cream-300 bg-cream-50">
        <div className="mx-auto max-w-6xl space-y-12 px-6 py-14">
          <div>
            <h2 className="font-display text-h2 font-medium text-ink-950">
              Design tokens
            </h2>
            <p className="mt-2 text-ink-500">
              Stage 1 preview — primary / accent scales, editorial type, soft
              shadows.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-medium tracking-wide text-ink-500 uppercase">
                Primary — deep teal
              </p>
              <div className="flex overflow-hidden rounded-md shadow-soft">
                {primaryScale.map(([step, hex]) => (
                  <div
                    key={step}
                    className="flex h-20 flex-1 items-end justify-center pb-1.5"
                    style={{ backgroundColor: hex }}
                  >
                    <span
                      className="text-[10px]"
                      style={{ color: Number(step) >= 500 ? "#FDFCFA" : "#15201E" }}
                    >
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-medium tracking-wide text-ink-500 uppercase">
                Accent — soft coral
              </p>
              <div className="flex overflow-hidden rounded-md shadow-soft">
                {accentScale.map(([step, hex]) => (
                  <div
                    key={step}
                    className="flex h-20 flex-1 items-end justify-center pb-1.5"
                    style={{ backgroundColor: hex }}
                  >
                    <span
                      className="text-[10px]"
                      style={{ color: Number(step) >= 500 ? "#FDFCFA" : "#15201E" }}
                    >
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4 rounded-card border border-cream-300 bg-cream-100 p-7 shadow-soft">
              <p className="text-sm font-medium tracking-wide text-ink-500 uppercase">
                Typography — Newsreader / Inter
              </p>
              <p className="font-display text-display font-medium text-ink-950">Aa</p>
              <p className="font-display text-h2 font-medium text-ink-950">
                Editorial serif headings
              </p>
              <p className="text-lead text-ink-700">
                Lead paragraph — Inter, fluid clamp() sizing.
              </p>
              <p className="text-ink-500">
                Body text — comfortable measure, warm ink on cream. Never pure
                black on pure white.
              </p>
            </div>
            <div className="space-y-5 rounded-card border border-cream-300 bg-cream-100 p-7 shadow-soft">
              <p className="text-sm font-medium tracking-wide text-ink-500 uppercase">
                Surfaces & status
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full bg-primary-100 px-3.5 py-1.5 text-sm text-primary-800">
                  Confirmed
                </span>
                <span className="rounded-full bg-accent-100 px-3.5 py-1.5 text-sm text-accent-800">
                  Pending
                </span>
                <span className="rounded-full bg-cream-200 px-3.5 py-1.5 text-sm text-ink-500">
                  Archived
                </span>
              </div>
              <div className="rounded-md bg-primary-800 p-5 text-cream-50 shadow-card">
                <p className="font-display text-h3 font-medium">
                  Dark teal section
                </p>
                <p className="mt-1 text-sm text-primary-200">
                  Used for health-tourism teaser & CTA bands.
                </p>
              </div>
              <div className="flex gap-3">
                <div className="h-12 flex-1 rounded-sm bg-cream-50 shadow-soft" />
                <div className="h-12 flex-1 rounded-md bg-cream-50 shadow-card" />
                <div className="h-12 flex-1 rounded-lg bg-cream-50 shadow-lift" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-6 py-8 text-sm text-ink-400">
        {t("common.brand")} — {t("footer.address")}
      </footer>
    </main>
  );
}
