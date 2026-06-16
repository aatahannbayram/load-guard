import { getPayload, type Payload } from "payload";
import config from "@/payload.config";
import type { Locale } from "@/i18n/routing";
import {
  mergeBlogLocale,
  mergeDepartmentLocale,
  mergeDoctorLocale,
  mergePageLocale,
  mergeServiceLocale,
} from "@/lib/content/apply-locale";
import type { Doctor, Service, Setting, Page, BlogPost, Department } from "@/payload-types";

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

export async function getPublishedServices(locale: Locale) {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "services",
    ...localeOptions(locale),
    where: { _status: { equals: "published" } },
    sort: "order",
    limit: 100,
    depth: 1,
  });
  return {
    ...result,
    docs: result.docs.map((doc) => mergeServiceLocale(doc, locale)),
  };
}

export async function getDoctors(locale: Locale) {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "doctors",
    ...localeOptions(locale),
    sort: "order",
    limit: 20,
    depth: 1,
  });
  return {
    ...result,
    docs: result.docs.map((doc) => mergeDoctorLocale(doc, locale)),
  };
}

export async function getServiceBySlug(locale: Locale, slug: string) {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "services",
    ...localeOptions(locale),
    where: {
      and: [
        { slug: { equals: slug } },
        { _status: { equals: "published" } },
      ],
    },
    limit: 1,
    depth: 1,
  });
  const doc = result.docs[0];
  return doc ? mergeServiceLocale(doc, locale) : null;
}

export async function getDoctorBySlug(locale: Locale, slug: string) {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "doctors",
    ...localeOptions(locale),
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  });
  const doc = result.docs[0];
  return doc ? mergeDoctorLocale(doc, locale) : null;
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

export type ServiceCategory = Service["category"];

export function groupServicesByCategory(services: Service[]) {
  const groups: Record<ServiceCategory, Service[]> = {
    examination: [],
    surgery: [],
    oculofacial: [],
  };
  for (const service of services) {
    groups[service.category].push(service);
  }
  return groups;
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
  return result.docs[0]
    ? mergePageLocale(result.docs[0], locale)
    : null;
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

export async function getBlogPostBySlug(
  locale: Locale,
  slug: string,
): Promise<BlogPost | null> {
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
  return result.docs[0]
    ? mergeBlogLocale(result.docs[0], locale)
    : null;
}

export async function getDepartments(locale: Locale) {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "departments",
    ...localeOptions(locale),
    sort: "order",
    limit: 20,
    depth: 1,
  });
  return {
    ...result,
    docs: result.docs.map((doc) => mergeDepartmentLocale(doc, locale)),
  };
}

export async function getDepartmentBySlug(
  locale: Locale,
  slug: string,
): Promise<Department | null> {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "departments",
    ...localeOptions(locale),
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  });
  return result.docs[0]
    ? mergeDepartmentLocale(result.docs[0], locale)
    : null;
}

export async function getRelatedServices(
  locale: Locale,
  category: Service["category"],
  excludeId: number,
  limit = 3,
) {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "services",
    ...localeOptions(locale),
    where: {
      and: [
        { _status: { equals: "published" } },
        { category: { equals: category } },
        { id: { not_equals: excludeId } },
      ],
    },
    limit,
    depth: 0,
  });
  return result.docs.map((doc) => mergeServiceLocale(doc, locale));
}

export async function getRelatedDoctors(
  locale: Locale,
  excludeId: number,
  limit = 3,
) {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "doctors",
    ...localeOptions(locale),
    where: { id: { not_equals: excludeId } },
    limit,
    depth: 0,
  });
  return result.docs.map((doc) => mergeDoctorLocale(doc, locale));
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
