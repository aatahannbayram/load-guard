import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isAdminOrEditor } from "@/access/roles";

export const Gallery: CollectionConfig = {
  slug: "gallery",
  admin: {
    useAsTitle: "caption",
    group: "Content",
  },
  access: {
    read: anyone,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  fields: [
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "caption", type: "text", localized: true },
    {
      name: "category",
      type: "select",
      options: [
        { label: "Clinic", value: "clinic" },
        { label: "Team", value: "team" },
        { label: "Equipment", value: "equipment" },
        { label: "Procedures", value: "procedures" },
      ],
      admin: { position: "sidebar" },
    },
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
  ],
};
