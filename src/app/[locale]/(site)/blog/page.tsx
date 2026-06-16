import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import { getListPageSeo } from "@/lib/content/seo";
import { getPublishedBlogPosts } from "@/lib/payload";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/layout/page-hero";
import { BlogCard } from "@/components/blog/blog-card";
import { Reveal } from "@/components/ui/reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const seo = getListPageSeo("blog", locale as Locale);
  return buildLocaleMetadata({
    locale,
    path: "/blog",
    title: seo.metaTitle,
    description: seo.metaDescription,
  });
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.blog");
  const tCategories = await getTranslations("pages.blog.categories");

  const { docs: posts } = await getPublishedBlogPosts(locale as Locale);

  return (
    <SiteShell locale={locale as Locale}>
      <PageHero eyebrow={t("title")} title={t("title")} subtitle={t("subtitle")} />

      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        {posts.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.id} delay={i * 0.05}>
                <BlogCard
                  post={post}
                  categoryLabel={
                    post.category
                      ? tCategories(post.category)
                      : tCategories("news")
                  }
                  readMoreLabel={t("readArticle")}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-center text-ink-500">{t("empty")}</p>
        )}
      </div>
    </SiteShell>
  );
}
