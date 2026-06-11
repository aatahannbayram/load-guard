import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isAdminOrEditor } from "@/access/roles";
import { seoField, slugField } from "@/fields/seo";

export const Departments: CollectionConfig = {
  slug: "departments",
  admin: {
    useAsTitle: "title",
    group: "Content",
  },
  access: {
    read: anyone,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    slugField,
    { name: "description", type: "richText", localized: true },
    { name: "image", type: "upload", relationTo: "media" },
    {
      name: "services",
      type: "relationship",
      relationTo: "services",
      hasMany: true,
    },
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
    seoField,
  ],
};
