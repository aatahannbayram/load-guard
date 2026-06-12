import type { Service } from "@/payload-types";
import { Reveal } from "@/components/ui/reveal";
import { ServiceTile } from "@/components/home/service-tile";

type ServicesVisualGridProps = {
  services: Service[];
  categoryLabel: (cat: Service["category"]) => string;
  learnMoreLabel: string;
  locale: string;
};

export function ServicesVisualGrid({
  services,
  categoryLabel,
  learnMoreLabel,
  locale,
}: ServicesVisualGridProps) {
  const featured =
    services.find((s) => s.slug === "cataract-surgery") ?? services[0];
  const rest = services.filter((s) => s.id !== featured?.id);

  return (
    <div className="space-y-5">
      {featured ? (
        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ServiceTile
              service={featured}
              categoryLabel={categoryLabel(featured.category)}
              learnMoreLabel={learnMoreLabel}
              locale={locale}
              featured
              className="min-h-[320px] lg:min-h-[380px]"
            />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {rest.slice(0, 2).map((service, i) => (
              <Reveal key={service.id} delay={0.06 * (i + 1)}>
                <ServiceTile
                  service={service}
                  categoryLabel={categoryLabel(service.category)}
                  learnMoreLabel={learnMoreLabel}
                  locale={locale}
                  className="min-h-[220px] lg:min-h-[180px]"
                />
              </Reveal>
            ))}
          </div>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.slice(2).map((service, i) => (
          <Reveal key={service.id} delay={0.04 * i}>
            <ServiceTile
              service={service}
              categoryLabel={categoryLabel(service.category)}
              learnMoreLabel={learnMoreLabel}
              locale={locale}
              className="min-h-[260px]"
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
