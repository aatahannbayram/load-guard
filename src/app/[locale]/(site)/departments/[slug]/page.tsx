import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { buildLocaleMetadata, DEFAULT_OG_IMAGE } from "@/lib/seo/metadata";
import { getDepartmentBySlug, getDepartments, getPayloadClient } from "@/lib/payload";
import { SiteShell } from "@/components/layout/site-shell";
import { RichTextBody } from "@/components/content/rich-text-body";
import { lexicalToBlocks } from "@/lib/richtext";
import { getMediaAlt, getMediaUrl } from "@/lib/media";
import { Reveal } from "@/components/ui/reveal";
import type { Service } from "@/payload-types";

export async function generateStaticParams() {
  const payload = await getPayloadClient();
  const departments = await payload.find({
    collection: "departments",
    limit: 50,
    depth: 0,
  });

  return routing.locales.flatMap((locale) =>
    departments.docs.map((dept) => ({ locale, slug: dept.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const dept = await getDepartmentBySlug(locale as Locale, slug);
  if (!dept) return {};
  const title = dept.seo?.metaTitle ?? dept.title;
  const description = dept.seo?.metaDescription ?? undefined;
  const image = getMediaUrl(dept.image, "card") ?? DEFAULT_OG_IMAGE;
  return buildLocaleMetadata({
    locale,
    path: `/departments/${slug}`,
    title,
    description,
    image,
  });
}

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.departments");
  const tCommon = await getTranslations("common");

  const department = await getDepartmentBySlug(locale as Locale, slug);
  if (!department) notFound();

  const imageUrl = getMediaUrl(department.image, "hero");
  const services = (department.services ?? []).filter(
    (s): s is Service => typeof s === "object" && s !== null,
  );

  return (
    <SiteShell locale={locale as Locale}>
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <h1 className="font-display text-h1 font-medium text-ink-950">
              {department.title}
            </h1>
            <div className="mt-6">
              <RichTextBody blocks={lexicalToBlocks(department.description)} />
            </div>
          </Reveal>
          {imageUrl ? (
            <Reveal delay={0.08}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-card">
                <Image
                  src={imageUrl}
                  alt={getMediaAlt(department.image, department.title)}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>
          ) : null}
        </div>

        {services.length ? (
          <div className="mt-16 border-t border-cream-300 pt-12">
            <h2 className="font-display text-h2 font-medium text-ink-950">
              {t("relatedServices")}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="group rounded-card border border-cream-300 bg-cream-50 p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
                >
                  <h3 className="font-display text-h3 font-medium text-ink-950">
                    {service.title}
                  </h3>
                  {service.excerpt ? (
                    <p className="mt-2 line-clamp-2 text-sm text-ink-500">
                      {service.excerpt}
                    </p>
                  ) : null}
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-700">
                    {tCommon("learnMore")}
                    <ArrowUpRight className="size-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </SiteShell>
  );
}
