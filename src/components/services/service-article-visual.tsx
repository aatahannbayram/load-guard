import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { CategoryIllustration } from "@/components/visual/category-illustration";
import { PHOTO_REPLACE_NOTE, getServiceVisualAlt } from "@/lib/visual-assets";
import type { Service } from "@/payload-types";

type ServiceArticleVisualProps = {
  paragraphs: string[];
  service: Service;
  visualSrc: string;
};

export async function ServiceArticleVisual({
  paragraphs,
  service,
  visualSrc,
}: ServiceArticleVisualProps) {
  const t = await getTranslations("pages.services");
  const insertAt = paragraphs.length > 1 ? 1 : 0;
  const alt = getServiceVisualAlt(service.title, service.category);

  return (
    <div className="prose prose-neutral max-w-none space-y-4 text-ink-700">
      {paragraphs.map((paragraph, index) => (
        <div key={paragraph.slice(0, 32)}>
          <p className="leading-relaxed">{paragraph}</p>
          {index === insertAt ? (
            <figure className="not-prose my-10 overflow-hidden rounded-[1.25rem] border border-cream-300/80 bg-cream-50 shadow-soft">
              <div className="relative aspect-[16/10] w-full bg-primary-100">
                <Image
                  src={visualSrc}
                  alt={alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 720px"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-tr from-primary-950/35 via-transparent to-transparent"
                />
                <CategoryIllustration
                  category={service.category}
                  dark
                  className="absolute bottom-4 right-4 size-24 opacity-30"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-cream-300/80 px-5 py-3 text-xs text-ink-500">
                <span>{t("procedureCaption")}</span>
                <span className="rounded-md bg-cream-200/80 px-2 py-0.5 text-[10px] font-medium text-ink-500">
                  {PHOTO_REPLACE_NOTE}
                </span>
              </figcaption>
            </figure>
          ) : null}
        </div>
      ))}
    </div>
  );
}
