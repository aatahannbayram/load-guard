import { getTranslations, getLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/home/section-intro";
import { SectionAtmosphere } from "@/components/ui/section-atmosphere";
import { ServiceTile } from "@/components/home/service-tile";
import type { Service } from "@/payload-types";
import { groupServicesByCategory } from "@/lib/payload";

type ServicesBentoProps = {
  services: Service[];
};

type ServiceCategory = Service["category"];

export async function ServicesBento({ services }: ServicesBentoProps) {
  const t = await getTranslations("home.services");
  const tCommon = await getTranslations("common");
  const locale = await getLocale();
  const groups = groupServicesByCategory(services);
  const featured =
    services.find((s) => s.slug === "cataract-surgery") ?? services[0];
  const secondary = services
    .filter((s) => s.id !== featured?.id)
    .slice(0, 5);

  const categoryLabel = (cat: ServiceCategory) => t(`categories.${cat}`);

  return (
    <SectionAtmosphere id="services" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionIntro
            eyebrow={t("eyebrow")}
            title={
              <>
                {t("title")}{" "}
                <em className="text-primary-600 italic">{t("titleAccent")}</em>
              </>
            }
            subtitle={t("subtitle")}
          />
        </Reveal>

        {featured ? (
          <div className="mt-14 grid auto-rows-fr gap-4 sm:gap-5 lg:grid-cols-12 lg:grid-rows-2 lg:gap-6">
            <Reveal className="h-full lg:col-span-7 lg:row-span-2">
              <ServiceTile
                service={featured}
                categoryLabel={categoryLabel(featured.category)}
                learnMoreLabel={tCommon("learnMore")}
                locale={locale}
                featured
                className="min-h-[320px] lg:min-h-[520px]"
              />
            </Reveal>
            {secondary.slice(0, 2).map((service, i) => (
              <Reveal
                key={service.id}
                delay={0.08 * (i + 1)}
                className="h-full lg:col-span-5"
              >
                <ServiceTile
                  service={service}
                  categoryLabel={categoryLabel(service.category)}
                  learnMoreLabel={tCommon("learnMore")}
                  locale={locale}
                  className="min-h-[240px] lg:min-h-0"
                />
              </Reveal>
            ))}
            {secondary.slice(2, 5).map((service, i) => (
              <Reveal
                key={service.id}
                delay={0.08 * (i + 3)}
                className="h-full lg:col-span-4"
              >
                <ServiceTile
                  service={service}
                  categoryLabel={categoryLabel(service.category)}
                  learnMoreLabel={tCommon("learnMore")}
                  locale={locale}
                  className="min-h-[220px] lg:min-h-0"
                />
              </Reveal>
            ))}
          </div>
        ) : null}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cream-300/70 bg-cream-50/80 px-5 py-4 sm:px-6">
          <p className="text-sm text-ink-600">
            {t("categoryCounts", {
              examination: groups.examination.length,
              surgery: groups.surgery.length,
              oculofacial: groups.oculofacial.length,
            })}
          </p>
          <Link
            href="/services"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-cream-300 bg-white px-4 py-2 text-sm font-semibold text-primary-800 shadow-soft transition-all duration-200 hover:border-accent-300/50 hover:bg-accent-50 hover:text-accent-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40"
          >
            {t("viewAll")}
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </SectionAtmosphere>
  );
}
