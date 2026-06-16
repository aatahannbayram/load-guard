import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import {
  getBlogPostBySlug,
  getPayloadClient,
  getRelatedBlogPosts,
} from "@/lib/payload";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DetailHero } from "@/components/layout/detail-hero";
import { StickyAppointmentCta } from "@/components/content/sticky-appointment-cta";
import { RelatedContent } from "@/components/content/related-content";
import { RichTextBody } from "@/components/content/rich-text-body";
import { lexicalToBlocks } from "@/lib/richtext";
import { getMediaAlt, getMediaUrl } from "@/lib/media";
import { CLINIC_BANNERS } from "@/lib/visual-assets";
import type { Doctor } from "@/payload-types";

export async function generateStaticParams() {
  const payload = await getPayloadClient();
  const posts = await payload.find({
    collection: "blog-posts",
    where: { _status: { equals: "published" } },
    limit: 100,
    depth: 0,
  });

  return routing.locales.flatMap((locale) =>
    posts.docs.map((post) => ({ locale, slug: post.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = await getBlogPostBySlug(locale as Locale, slug);
  if (!post) return {};
  const title = post.seo?.metaTitle ?? post.title;
  const description = post.seo?.metaDescription ?? undefined;
  const image = getMediaUrl(post.cover, "card") ?? CLINIC_BANNERS.reception;
  return buildLocaleMetadata({
    locale,
    path: `/blog/${slug}`,
    title,
    description,
    image,
    type: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const tNav = await getTranslations("nav");
  const tCategories = await getTranslations("pages.blog.categories");

  const post = await getBlogPostBySlug(locale as Locale, slug);
  if (!post) notFound();

  const related = await getRelatedBlogPosts(
    locale as Locale,
    post.category,
    post.id,
  );
  const coverUrl = getMediaUrl(post.cover, "hero");
  const author = typeof post.author === "object" ? (post.author as Doctor) : null;
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const metaLine = [post.category ? tCategories(post.category) : null, date, author?.name]
    .filter(Boolean)
    .join(" · ");

  return (
    <SiteShell locale={locale as Locale}>
      <DetailHero
        imageSrc={coverUrl ?? CLINIC_BANNERS.examHuvitz}
        imageAlt={getMediaAlt(post.cover, post.title)}
        eyebrow={metaLine || undefined}
        title={post.title}
        priority
      />

      <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <Breadcrumbs
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("blog"), href: "/blog" },
            { label: post.title },
          ]}
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          <article className="min-w-0 max-w-3xl">
            <RichTextBody blocks={lexicalToBlocks(post.content)} />

            <RelatedContent
              items={related.map((item) => ({
                href: `/blog/${item.slug}`,
                title: item.title,
              }))}
              titleKey="relatedPosts"
            />
          </article>

          <StickyAppointmentCta />
        </div>
      </div>
    </SiteShell>
  );
}
