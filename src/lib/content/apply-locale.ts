import type { Locale } from "@/i18n/routing";
import type { BlogPost, Page } from "@/payload-types";
import { getBlogSeo, getPageSeo } from "@/lib/content/seo";
import { mergeSeoGroup } from "@/lib/content/seo/types";

export function mergePageLocale(page: Page, locale: Locale): Page {
  return mergeSeoGroup<Page>(page, getPageSeo(page.slug, locale));
}

export function mergeBlogLocale(post: BlogPost, locale: Locale): BlogPost {
  return mergeSeoGroup<BlogPost>(post, getBlogSeo());
}
