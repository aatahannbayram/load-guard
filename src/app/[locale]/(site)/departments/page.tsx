import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import { getListPageSeo } from "@/lib/content/seo";
import { getDepartments } from "@/lib/payload";
import { SiteShell } from "@/components/layout/site-shell";
import { Reveal } from "@/components/ui/reveal";
import { lexicalToParagraphs } from "@/lib/richtext";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const seo = getListPageSeo("departments", locale as Locale);
  return buildLocaleMetadata({
    locale,
    path: "/departments",
    title: seo.metaTitle,
    description: seo.metaDescription,
  });
}

export default async function DepartmentsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.departments");
  const tCommon = await getTranslations("common");

  const { docs: departments } = await getDepartments(locale as Locale);
  if (!departments.length) notFound();

  return (
    <SiteShell locale={locale as Locale}>
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <Reveal>
          <h1 className="font-display text-h1 font-medium text-ink-950">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-2xl text-lead text-ink-500">{t("subtitle")}</p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept, i) => {
            const excerpt = lexicalToParagraphs(dept.description)[0];
            return (
              <Reveal key={dept.id} delay={i * 0.05}>
                <Link
                  href={`/departments/${dept.slug}`}
                  className="group flex h-full flex-col rounded-card border border-cream-300 bg-cream-50 p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
                >
                  <h2 className="font-display text-h3 font-medium text-ink-950">
                    {dept.title}
                  </h2>
                  {excerpt ? (
                    <p className="mt-3 line-clamp-3 flex-1 text-sm text-ink-500">
                      {excerpt}
                    </p>
                  ) : null}
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary-700">
                    {tCommon("learnMore")}
                    <ArrowUpRight className="size-4" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </SiteShell>
  );
}
