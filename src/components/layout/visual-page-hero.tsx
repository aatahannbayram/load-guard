"use client";

import { ImmersiveFrame } from "@/components/ui/immersive-frame";
import { Reveal } from "@/components/ui/reveal";

type VisualPageHeroProps = {
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  priority?: boolean;
};

export function VisualPageHero({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  subtitle,
  priority = false,
}: VisualPageHeroProps) {
  return (
    <section className="px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <ImmersiveFrame
          imageSrc={imageSrc}
          imageAlt={imageAlt}
          priority={priority}
          overlay="center"
          className="min-h-[min(46vh,420px)] sm:min-h-[min(42vh,460px)]"
          contentClassName="flex min-h-[inherit] flex-col items-center justify-center text-center"
        >
          <Reveal>
            <div className="w-full max-w-3xl px-6 py-12 sm:px-10 sm:py-16">
              <p className="mb-4 inline-flex rounded-full border border-cream-50/25 bg-cream-50/10 px-4 py-1.5 text-xs font-medium tracking-wide text-cream-100 backdrop-blur-sm">
                {eyebrow}
              </p>
              <h1 className="font-display text-[clamp(1.85rem,1.2rem+2.2vw,3.25rem)] font-medium leading-[1.1] tracking-tight text-cream-50">
                {title}
              </h1>
              {subtitle ? (
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-primary-100/95 sm:text-base">
                  {subtitle}
                </p>
              ) : null}
            </div>
          </Reveal>
        </ImmersiveFrame>
      </div>
    </section>
  );
}
