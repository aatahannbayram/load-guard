"use client";

import { useState } from "react";
import Image from "next/image";
import { Plane, Ship, TrainFront, Truck } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/reveal";
import { getMediaUrl, getMediaAlt } from "@/lib/media";
import { cn } from "@/lib/utils";
import type { Product } from "@/payload-types";
import type { ProductMode } from "@/lib/payload";

const MODE_ICONS: Record<ProductMode, typeof Truck> = {
  road: Truck,
  sea: Ship,
  rail: TrainFront,
  air: Plane,
};

const MODES: ProductMode[] = ["road", "sea", "rail", "air"];

export function ProductsGrid({ products }: { products: Product[] }) {
  const t = useTranslations("pages.products");
  const [activeMode, setActiveMode] = useState<ProductMode | "all">("all");

  const filtered =
    activeMode === "all" ? products : products.filter((p) => p.mode?.includes(activeMode));

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveMode("all")}
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
            activeMode === "all"
              ? "border-primary-800 bg-primary-800 text-white"
              : "border-cream-300 bg-cream-50 text-ink-600 hover:bg-cream-200",
          )}
        >
          {t("filterAll")}
        </button>
        {MODES.map((mode) => {
          const Icon = MODE_ICONS[mode];
          return (
            <button
              key={mode}
              type="button"
              onClick={() => setActiveMode(mode)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                activeMode === mode
                  ? "border-primary-800 bg-primary-800 text-white"
                  : "border-cream-300 bg-cream-50 text-ink-600 hover:bg-cream-200",
              )}
            >
              <Icon className="size-3.5" aria-hidden />
              {t(`mode.${mode}`)}
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const imageUrl = getMediaUrl(product.image, "card");
            return (
              <Reveal key={product.id}>
                <div className="flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-cream-300 bg-cream-50 shadow-soft">
                  {imageUrl ? (
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={imageUrl}
                        alt={getMediaAlt(product.image, product.name)}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap gap-1.5">
                      {product.mode?.map((mode) => (
                        <span
                          key={mode}
                          className="inline-flex items-center gap-1 rounded-full bg-primary-800/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary-800"
                        >
                          {t(`mode.${mode}`)}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-ink-950">
                      {product.name}
                    </h3>
                    <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-ink-500">
                      {product.size ? (
                        <>
                          <dt className="font-medium text-ink-700">{t("sizeLabel")}</dt>
                          <dd>{product.size}</dd>
                        </>
                      ) : null}
                      {product.ply ? (
                        <>
                          <dt className="font-medium text-ink-700">{t("plyLabel")}</dt>
                          <dd>{product.ply}</dd>
                        </>
                      ) : null}
                      {product.pressureRating ? (
                        <>
                          <dt className="font-medium text-ink-700">{t("pressureLabel")}</dt>
                          <dd>{product.pressureRating}</dd>
                        </>
                      ) : null}
                    </dl>
                    {product.useCase ? (
                      <p className="mt-3 text-sm leading-relaxed text-ink-600">
                        {product.useCase}
                      </p>
                    ) : null}
                    {product.certifications && product.certifications.length > 0 ? (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {product.certifications.map((cert) => (
                          <li
                            key={cert.id ?? cert.name}
                            className="rounded-full border border-cream-300 px-2.5 py-1 text-[11px] font-medium text-ink-600"
                          >
                            {cert.name}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      ) : (
        <p className="mt-10 text-center text-sm text-ink-500">{t("empty")}</p>
      )}
    </div>
  );
}
