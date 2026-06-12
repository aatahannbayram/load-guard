import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/reveal";
import { RichTextBody } from "@/components/content/rich-text-body";
import { SmartLink } from "@/components/content/smart-link";
import { VisualPageHero } from "@/components/layout/visual-page-hero";
import { PillButtonLink } from "@/components/ui/pill-button-link";
import { lexicalToBlocks } from "@/lib/richtext";
import { getMediaAlt, getMediaUrl } from "@/lib/media";
import { getPageHeroFallback } from "@/lib/visual-assets";
import { cn } from "@/lib/utils";
import type { Page } from "@/payload-types";

type PageBlock = NonNullable<Page["layout"]>[number];

function HeroBlock({
  block,
  slug,
  eyebrow,
}: {
  block: Extract<PageBlock, { blockType: "hero" }>;
  slug?: string;
  eyebrow: string;
}) {
  const imageUrl = getMediaUrl(block.image, "hero") ?? getPageHeroFallback(slug);
  const title = (
    <>
      {block.heading}{" "}
      {block.accentWord ? (
        <em className="text-accent-300 italic">{block.accentWord}</em>
      ) : null}
    </>
  );

  if (imageUrl) {
    return (
      <>
        <VisualPageHero
          imageSrc={imageUrl}
          imageAlt={getMediaAlt(block.image, block.heading)}
          eyebrow={eyebrow}
          title={title}
          subtitle={block.subheading ?? undefined}
          priority
        />
        {block.ctaLabel && block.ctaHref ? (
          <div className="mx-auto flex max-w-6xl justify-center px-6 pb-10 pt-2">
            <SmartLink
              href={block.ctaHref}
              className="inline-flex rounded-full bg-accent-600 px-6 py-3 text-sm font-semibold text-white shadow-glow-brand hover:bg-accent-700"
            >
              {block.ctaLabel}
            </SmartLink>
          </div>
        ) : null}
      </>
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-cream-300 bg-cream-50">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <Reveal>
          <h1 className="font-display text-h1 font-medium text-ink-950">{title}</h1>
          {block.subheading ? (
            <p className="mt-5 max-w-xl text-lead text-ink-500">{block.subheading}</p>
          ) : null}
          {block.ctaLabel && block.ctaHref ? (
            <div className="mt-8">
              <PillButtonLink href={block.ctaHref} magnetic={false}>
                {block.ctaLabel}
              </PillButtonLink>
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

function RichTextBlock({
  block,
}: {
  block: Extract<PageBlock, { blockType: "richText" }>;
}) {
  const blocks = lexicalToBlocks(block.content);
  return (
    <section className="py-10 lg:py-14">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <RichTextBody blocks={blocks} />
        </Reveal>
      </div>
    </section>
  );
}

function ImageWithTextBlock({
  block,
}: {
  block: Extract<PageBlock, { blockType: "imageWithText" }>;
}) {
  const imageUrl = getMediaUrl(block.image, "card");
  const imageRight = block.imagePosition === "right";

  return (
    <section className="py-10 lg:py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2">
        {imageUrl ? (
          <Reveal className={cn(imageRight && "lg:order-2")}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] shadow-lift">
              <Image
                src={imageUrl}
                alt={getMediaAlt(block.image, "")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        ) : null}
        <Reveal delay={0.08} className={cn(imageRight && "lg:order-1")}>
          <RichTextBody blocks={lexicalToBlocks(block.content)} />
        </Reveal>
      </div>
    </section>
  );
}

function CtaBandBlock({
  block,
}: {
  block: Extract<PageBlock, { blockType: "ctaBand" }>;
}) {
  return (
    <section className="py-8 lg:py-10">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="rounded-[1.25rem] bg-primary-800 px-8 py-10 text-center shadow-lift lg:px-14">
            <h2 className="font-display text-h2 font-medium text-cream-50">
              {block.heading}
            </h2>
            <div className="mt-6 flex justify-center">
              <PillButtonLink href={block.buttonHref} variant="light" magnetic={false}>
                {block.buttonLabel}
              </PillButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StatsBlock({
  block,
}: {
  block: Extract<PageBlock, { blockType: "stats" }>;
}) {
  const items = block.items ?? [];
  if (!items.length) return null;

  return (
    <section className="border-y border-cream-300 bg-cream-50 py-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.id ?? item.label} delay={i * 0.05}>
            <div className="text-center md:text-left">
              <p className="font-display text-h2 font-medium text-primary-800">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-ink-500">{item.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export async function PageBlocks({
  layout,
  slug,
  omitBlockTypes,
}: {
  layout?: Page["layout"] | null;
  slug?: string;
  omitBlockTypes?: PageBlock["blockType"][];
}) {
  if (!layout?.length) return null;

  const blocks = omitBlockTypes?.length
    ? layout.filter((block) => !omitBlockTypes.includes(block.blockType))
    : layout;

  if (!blocks.length) return null;

  const tHome = await getTranslations("home");
  const tHt = await getTranslations("pages.healthTourismVisual.gallery");
  const heroEyebrow =
    slug === "health-tourism"
      ? tHt("eyebrow")
      : slug === "contact"
        ? tHome("location.eyebrow")
        : slug === "about"
          ? tHome("doctors.eyebrow")
          : "See Well";

  return (
    <>
      {blocks.map((block) => {
        switch (block.blockType) {
          case "hero":
            return (
              <HeroBlock key={block.id} block={block} slug={slug} eyebrow={heroEyebrow} />
            );
          case "richText":
            return <RichTextBlock key={block.id} block={block} />;
          case "imageWithText":
            return <ImageWithTextBlock key={block.id} block={block} />;
          case "ctaBand":
            return <CtaBandBlock key={block.id} block={block} />;
          case "stats":
            return <StatsBlock key={block.id} block={block} />;
          default:
            return null;
        }
      })}
    </>
  );
}

export function pageHasHeroBlock(layout?: Page["layout"] | null) {
  return layout?.some((block) => block.blockType === "hero") ?? false;
}
