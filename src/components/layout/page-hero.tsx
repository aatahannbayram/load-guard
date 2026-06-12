import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/home/section-intro";
import { SectionAtmosphere } from "@/components/ui/section-atmosphere";

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
};

export function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <SectionAtmosphere grain={false} className="border-b border-cream-300/80">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <Reveal>
          <SectionIntro eyebrow={eyebrow} title={title} subtitle={subtitle} />
        </Reveal>
      </div>
    </SectionAtmosphere>
  );
}
