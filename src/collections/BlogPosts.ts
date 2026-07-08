import type { CollectionConfig } from "payload";
import { anyone, isAdmin } from "@/access/roles";
import { seoField, slugField } from "@/fields/seo";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";

export const BlogPosts: CollectionConfig = {
  slug: "blog-posts",
  labels: COLLECTION_LABELS.blogPosts,
  admin: {
    useAsTitle: "title",
    group: CMS_GROUPS.content,
    defaultColumns: ["title", "category", "publishedAt", "_status"],
  },
  versions: { drafts: true },
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    slugField,
    { name: "cover", type: "upload", relationTo: "media" },
    { name: "content", type: "richText", localized: true },
    {
      name: "category",
      type: "select",
      options: [
        { label: "Industry News", value: "industry-news" },
        { label: "Guides", value: "guides" },
        { label: "Case Studies", value: "case-studies" },
        { label: "Company News", value: "company-news" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "tags",
      type: "array",
      fields: [{ name: "tag", type: "text", localized: true }],
    },
    {
      name: "authorName",
      type: "text",
      admin: { position: "sidebar" },
    },
    {
      name: "publishedAt",
      type: "date",
      admin: { position: "sidebar", date: { pickerAppearance: "dayOnly" } },
    },
    seoField,
  ],
};
