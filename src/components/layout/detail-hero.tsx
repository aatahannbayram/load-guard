"use client";

import { ImmersiveFrame } from "@/components/ui/immersive-frame";
import { Reveal } from "@/components/ui/reveal";

type DetailHeroProps = {
  imageSrc?: string;
  imageAlt: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  priority?: boolean;
};

function DetailHeroBody({
  eyebrow,
  title,
  subtitle,
}: Pick<DetailHeroProps, "eyebrow" | "title" | "subtitle">) {
  return (
    <Reveal>
      <div className="w-full max-w-3xl px-6 py-12 sm:px-10 sm:py-16">
        {eyebrow ? (
          <p className="mb-4 inline-flex rounded-full border border-cream-50/25 bg-cream-50/10 px-4 py-1.5 text-xs font-medium tracking-wide text-cream-100 backdrop-blur-sm">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display text-[clamp(1.75rem,1.2rem+2vw,3rem)] font-medium leading-[1.12] tracking-tight text-cream-50">
          {title}
        </h1>
        {subtitle ? (
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-primary-100/95 sm:text-base">
            {subtitle}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}

export function DetailHero({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  subtitle,
  priority = false,
}: DetailHeroProps) {
  return (
    <section className="px-4 pt-4 sm:px-6 lg:pt-6">
      <div className="mx-auto max-w-6xl">
        {imageSrc ? (
          <ImmersiveFrame
            imageSrc={imageSrc}
            imageAlt={imageAlt}
            priority={priority}
            overlay="center"
            className="min-h-[min(52vh,420px)] sm:min-h-[min(48vh,460px)]"
            contentClassName="flex min-h-[inherit] flex-col items-center justify-center text-center"
          >
            <DetailHeroBody eyebrow={eyebrow} title={title} subtitle={subtitle} />
          </ImmersiveFrame>
        ) : (
          <div className="flex min-h-[min(38vh,320px)] flex-col items-center justify-center rounded-[1.75rem] bg-primary-900 text-center shadow-lift">
            <DetailHeroBody eyebrow={eyebrow} title={title} subtitle={subtitle} />
          </div>
        )}
      </div>
    </section>
  );
}
