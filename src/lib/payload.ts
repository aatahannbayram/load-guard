import { getPayload, type Payload } from "payload";
import config from "@/payload.config";
import type { Locale } from "@/i18n/routing";
import { mergeBlogLocale, mergePageLocale } from "@/lib/content/apply-locale";
import type { Setting, Page, BlogPost, Product } from "@/payload-types";

let client: Promise<Payload> | null = null;

export async function getPayloadClient(): Promise<Payload> {
  if (!client) {
    client = getPayload({ config });
  }
  return client;
}

const localeOptions = (locale: Locale) => ({
  locale,
  fallbackLocale: "en" as const,
});

export async function getPublishedProducts(locale: Locale) {
  const payload = await getPayloadClient();
  return payload.find({
    collection: "products",
    ...localeOptions(locale),
    where: { _status: { equals: "published" } },
    sort: "order",
    limit: 100,
    depth: 1,
  });
}

export async function getSettings(locale: Locale): Promise<Setting | null> {
  const payload = await getPayloadClient();
  try {
    return await payload.findGlobal({
      slug: "settings",
      ...localeOptions(locale),
    });
  } catch {
    return null;
  }
}

export async function getPublishedPages(locale: Locale) {
  const payload = await getPayloadClient();
  return payload.find({
    collection: "pages",
    ...localeOptions(locale),
    where: { _status: { equals: "published" } },
    limit: 50,
    depth: 1,
  });
}

export async function getPageBySlug(locale: Locale, slug: string): Promise<Page | null> {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "pages",
    ...localeOptions(locale),
    where: {
      and: [{ slug: { equals: slug } }, { _status: { equals: "published" } }],
    },
    limit: 1,
    depth: 2,
  });
  return result.docs[0] ? mergePageLocale(result.docs[0], locale) : null;
}

export async function getPublishedBlogPosts(locale: Locale) {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "blog-posts",
    ...localeOptions(locale),
    where: { _status: { equals: "published" } },
    sort: "-publishedAt",
    limit: 50,
    depth: 1,
  });
  return {
    ...result,
    docs: result.docs.map((doc) => mergeBlogLocale(doc, locale)),
  };
}

export async function getBlogPostBySlug(locale: Locale, slug: string): Promise<BlogPost | null> {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "blog-posts",
    ...localeOptions(locale),
    where: {
      and: [{ slug: { equals: slug } }, { _status: { equals: "published" } }],
    },
    limit: 1,
    depth: 2,
  });
  return result.docs[0] ? mergeBlogLocale(result.docs[0], locale) : null;
}

export async function getRelatedBlogPosts(
  locale: Locale,
  category: string | null | undefined,
  excludeId: number,
  limit = 3,
) {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "blog-posts",
    ...localeOptions(locale),
    where: {
      and: [
        { _status: { equals: "published" } },
        { id: { not_equals: excludeId } },
        ...(category ? [{ category: { equals: category } }] : []),
      ],
    },
    sort: "-publishedAt",
    limit,
    depth: 0,
  });
  return result.docs.map((doc) => mergeBlogLocale(doc, locale));
}

export type ProductMode = NonNullable<Product["mode"]>[number];
