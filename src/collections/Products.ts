import type { CollectionConfig } from "payload";
import { anyone, isAdmin } from "@/access/roles";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";

export const Products: CollectionConfig = {
  slug: "products",
  labels: COLLECTION_LABELS.products,
  admin: {
    useAsTitle: "name",
    group: CMS_GROUPS.content,
    defaultColumns: ["name", "mode", "size", "order"],
  },
  versions: { drafts: true },
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    { name: "name", type: "text", required: true, localized: true },
    {
      name: "mode",
      type: "select",
      hasMany: true,
      required: true,
      options: [
        { label: "Road", value: "road" },
        { label: "Sea", value: "sea" },
        { label: "Rail", value: "rail" },
        { label: "Air", value: "air" },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "size", type: "text", admin: { description: "e.g. 1200mm x 1800mm" } },
        { name: "ply", type: "text", admin: { description: "e.g. 2-ply kraft paper" } },
        { name: "pressureRating", type: "text", admin: { description: "e.g. 0.3 bar" } },
      ],
    },
    { name: "useCase", type: "textarea", localized: true },
    {
      name: "certifications",
      type: "array",
      admin: { description: "Only list certifications actually held." },
      fields: [{ name: "name", type: "text", required: true }],
    },
    { name: "image", type: "upload", relationTo: "media" },
    { name: "specSheet", type: "relationship", relationTo: "documents" },
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
  ],
};
