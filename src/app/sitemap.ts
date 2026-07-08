import type { MetadataRoute } from "next";
import { getPayloadClient } from "@/lib/payload";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo/site-url";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayloadClient();
  const now = new Date();

  const staticPaths = ["", "/solutions", "/products", "/about", "/contact", "/blog"];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      entries.push({
        url: absoluteUrl(locale, path || "/"),
        lastModified: now,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.8,
      });
    }
  }

  try {
    const [pages, posts] = await Promise.all([
      payload.find({
        collection: "pages",
        where: { _status: { equals: "published" } },
        limit: 100,
        depth: 0,
      }),
      payload.find({
        collection: "blog-posts",
        where: { _status: { equals: "published" } },
        limit: 200,
        depth: 0,
      }),
    ]);

    const slugEntries = (
      slugs: { slug: string; updatedAt?: string }[],
      prefix: string,
      priority = 0.7,
    ) => {
      for (const locale of routing.locales) {
        for (const doc of slugs) {
          entries.push({
            url: absoluteUrl(locale, `${prefix}/${doc.slug}`),
            lastModified: doc.updatedAt ? new Date(doc.updatedAt) : now,
            changeFrequency: "monthly",
            priority,
          });
        }
      }
    };

    slugEntries(pages.docs, "", 0.7);
    slugEntries(posts.docs, "/blog", 0.65);
  } catch {
    // Static entries only if CMS is unreachable during build or runtime.
  }

  return entries;
}
