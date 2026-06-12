import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isAdminOrEditor } from "@/access/roles";
import { seoField, slugField } from "@/fields/seo";
import { CMS_GROUPS } from "@/lib/cms-admin";

export const BlogPosts: CollectionConfig = {
  slug: "blog-posts",
  labels: {
    singular: "Blog yazısı",
    plural: "Blog yazıları",
  },
  admin: {
    useAsTitle: "title",
    group: CMS_GROUPS.content,
    defaultColumns: ["title", "category", "publishedAt", "_status"],
  },
  versions: { drafts: true },
  access: {
    read: anyone,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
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
        { label: "Eye Health", value: "eye-health" },
        { label: "Treatments", value: "treatments" },
        { label: "Aesthetics", value: "aesthetics" },
        { label: "Health Tourism", value: "health-tourism" },
        { label: "Clinic News", value: "news" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "tags",
      type: "array",
      fields: [{ name: "tag", type: "text", localized: true }],
    },
    {
      name: "author",
      type: "relationship",
      relationTo: "doctors",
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
