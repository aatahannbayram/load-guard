import { Reveal } from "@/components/ui/reveal";

type PageHeaderProps = {
  title: string;
  subtitle?: string | null;
};

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="border-b border-cream-300 bg-cream-50">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <Reveal>
          <h1 className="font-display text-h1 font-medium text-ink-950">{title}</h1>
          {subtitle ? (
            <p className="mt-4 max-w-2xl text-lead text-ink-500">{subtitle}</p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
