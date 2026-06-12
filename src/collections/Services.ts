import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isAdminOrEditor } from "@/access/roles";
import { seoField, slugField } from "@/fields/seo";
import { CMS_GROUPS } from "@/lib/cms-admin";

export const Services: CollectionConfig = {
  slug: "services",
  labels: {
    singular: "Hizmet",
    plural: "Hizmetler",
  },
  admin: {
    useAsTitle: "title",
    group: CMS_GROUPS.content,
    defaultColumns: ["title", "category", "order", "_status"],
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
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Examination & Tests", value: "examination" },
        { label: "Eye Surgeries", value: "surgery" },
        { label: "Oculofacial & Aesthetics", value: "oculofacial" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "excerpt",
      type: "textarea",
      localized: true,
      admin: { description: "Short summary for cards and meta description fallback." },
    },
    { name: "content", type: "richText", localized: true },
    {
      name: "images",
      type: "upload",
      relationTo: "media",
      hasMany: true,
    },
    {
      name: "relatedServices",
      type: "relationship",
      relationTo: "services",
      hasMany: true,
      filterOptions: ({ id }) => ({ id: { not_equals: id } }),
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: { position: "sidebar" },
    },
    seoField,
  ],
};
