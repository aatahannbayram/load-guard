import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  CalendarCheck,
  Globe2,
  MapPin,
  MessageCircle,
  Plane,
  Stethoscope,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { PillButtonLink } from "@/components/ui/pill-button-link";
import { HEALTH_TOURISM_IMAGES } from "@/lib/visual-assets";
import { ClinicVideoFeature } from "@/components/visual/clinic-video-feature";

const stepIcons = [MessageCircle, CalendarCheck, Stethoscope, Plane] as const;

export async function HealthTourismVisualSections() {
  const t = await getTranslations("pages.healthTourismVisual");
  const tVideo = await getTranslations("home.video");

  const steps = t.raw("steps") as Array<{ title: string; description: string }>;
  const reasons = t.raw("reasonsList") as Array<{ title: string; description: string }>;

  const gallery = [
    { src: HEALTH_TOURISM_IMAGES.tirana, alt: t("gallery.tirana") },
    { src: HEALTH_TOURISM_IMAGES.partner, alt: t("gallery.partner") },
    { src: HEALTH_TOURISM_IMAGES.journey, alt: t("gallery.journey") },
    { src: HEALTH_TOURISM_IMAGES.exterior, alt: t("gallery.exterior") },
  ] as const;

  return (
    <>
      <section className="border-b border-cream-300/80 bg-cream-50/60 py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary-700">
              {t("gallery.eyebrow")}
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-h2 font-medium text-ink-950">
              {t("gallery.title")}
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {gallery.map((item, i) => (
              <Reveal key={item.src} delay={i * 0.05}>
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[1.15rem] shadow-soft sm:aspect-[3/4]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950/55 via-transparent to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 p-3 text-xs font-medium text-cream-50">
                    {item.alt}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary-700">
              {t("process.eyebrow")}
            </p>
            <h2 className="mt-3 font-display text-h2 font-medium text-ink-950">
              {t("process.title")}
            </h2>
          </Reveal>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => {
              const Icon = stepIcons[i] ?? MessageCircle;
              return (
                <Reveal key={step.title} delay={i * 0.06}>
                  <li className="relative flex h-full flex-col rounded-[1.25rem] border border-cream-300/90 bg-cream-50/95 p-6 shadow-soft">
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="mt-4 text-xs font-medium tabular-nums text-accent-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 font-display text-h3 font-medium text-ink-950">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.description}</p>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="border-y border-cream-300/80 bg-primary-50/50 py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary-700">
              {t("reasons.eyebrow")}
            </p>
            <h2 className="mt-3 font-display text-h2 font-medium text-ink-950">
              {t("reasons.title")}
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {reasons.map((reason, i) => (
              <Reveal key={reason.title} delay={i * 0.06}>
                <article className="overflow-hidden rounded-[1.25rem] border border-cream-300/90 bg-cream-50 shadow-soft">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={
                        i === 0
                          ? HEALTH_TOURISM_IMAGES.tirana
                          : i === 1
                            ? HEALTH_TOURISM_IMAGES.exterior
                            : HEALTH_TOURISM_IMAGES.partner
                      }
                      alt={reason.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-950/70 to-transparent" />
                    <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-cream-50/90 px-3 py-1 text-xs font-medium text-primary-800">
                      <Globe2 className="size-3.5" aria-hidden />
                      {t("reasons.badge")}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-h3 font-medium text-ink-950">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">
                      {reason.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-col items-start gap-4 rounded-[1.25rem] border border-primary-200 bg-cream-50 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-accent-500" aria-hidden />
                <p className="text-sm leading-relaxed text-ink-600">{t("locationNote")}</p>
              </div>
              <PillButtonLink href="/contact" magnetic={false}>
                {t("cta")}
              </PillButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <ClinicVideoFeature
        eyebrow={tVideo("eyebrow")}
        title={tVideo("title")}
        subtitle={tVideo("subtitle")}
        playLabel={tVideo("play")}
        posterAlt={tVideo("posterAlt")}
        className="border-t-0"
      />
    </>
  );
}
