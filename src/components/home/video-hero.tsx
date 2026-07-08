import { Download } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PillButtonLink } from "@/components/ui/pill-button-link";
import { Reveal } from "@/components/ui/reveal";

type VideoHeroProps = {
  catalogUrl?: string | null;
};

export async function VideoHero({ catalogUrl }: VideoHeroProps) {
  const t = await getTranslations("hero");

  return (
    <section className="relative overflow-hidden bg-primary-950">
      <video
        aria-hidden
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/video/hero-truck-close-poster.jpg"
        className="absolute inset-0 size-full object-cover"
      >
        <source src="/assets/video/hero-truck-close.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-950/55 to-primary-950/35"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-primary-950/85 via-primary-950/30 to-transparent lg:from-primary-950/90 lg:via-primary-950/20"
      />
      <div
        aria-hidden
        className="site-grain absolute inset-0 opacity-[0.06]"
      />

      <div className="relative mx-auto flex min-h-[min(78vh,680px)] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6 lg:min-h-[min(82vh,720px)]">
        <Reveal>
          <p className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-md sm:text-xs">
            {t("eyebrow")}
          </p>
          <h1 className="max-w-3xl font-display text-[clamp(2.5rem,1.7rem+3.5vw,4.75rem)] font-semibold uppercase leading-[1.03] tracking-tight text-white">
            {t("titleStart")} <span className="text-accent-500">{t("titleAccent")}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {t("subtitle")}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <PillButtonLink href="/contact" variant="primary">
              {t("ctaQuote")}
            </PillButtonLink>
            {catalogUrl ? (
              <a
                href={catalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 py-2.5 pl-2.5 pr-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40"
              >
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15">
                  <Download className="size-4" aria-hidden />
                </span>
                <span className="whitespace-nowrap">{t("ctaCatalog")}</span>
              </a>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
