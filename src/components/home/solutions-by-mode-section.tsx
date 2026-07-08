import { Plane, Ship, TrainFront, Truck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/home/section-intro";

const MODES = [
  { key: "road", icon: Truck },
  { key: "sea", icon: Ship },
  { key: "rail", icon: TrainFront },
  { key: "air", icon: Plane },
] as const;

export async function SolutionsByModeSection() {
  const t = await getTranslations("home.solutionsByMode");

  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionIntro eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MODES.map(({ key, icon: Icon }, i) => (
            <Reveal key={key} delay={i * 0.05}>
              <Link
                href="/solutions"
                className="group flex h-full flex-col rounded-[1.25rem] border border-cream-300 bg-cream-50 p-6 shadow-soft transition-shadow hover:shadow-card"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-lg bg-primary-800 text-accent-500 transition-colors group-hover:bg-accent-500 group-hover:text-ink-950">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold uppercase tracking-tight text-ink-950">
                  {t(`${key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {t(`${key}.risk`)}
                </p>
                <p className="mt-3 text-sm font-medium leading-relaxed text-primary-700">
                  {t(`${key}.solution`)}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
