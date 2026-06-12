import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isAdminOrEditor } from "@/access/roles";
import { seoField, slugField } from "@/fields/seo";
import { CMS_GROUPS } from "@/lib/cms-admin";

export const Doctors: CollectionConfig = {
  slug: "doctors",
  labels: {
    singular: "Doktor",
    plural: "Doktorlar",
  },
  admin: {
    useAsTitle: "name",
    group: CMS_GROUPS.content,
    defaultColumns: ["name", "title", "specialty", "order"],
  },
  access: {
    read: anyone,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  fields: [
    { name: "name", type: "text", required: true },
    slugField,
    {
      name: "title",
      type: "text",
      required: true,
      localized: true,
      admin: { description: "e.g. Ophthalmologist, Assistant, Coordinator" },
    },
    {
      name: "specialty",
      type: "text",
      localized: true,
      admin: { description: "e.g. Cataract & refractive surgery" },
    },
    { name: "photo", type: "upload", relationTo: "media" },
    { name: "bio", type: "richText", localized: true },
    {
      name: "schedule",
      type: "relationship",
      relationTo: "team-schedule",
      admin: { description: "Weekly availability used on the profile page." },
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: { position: "sidebar", description: "Lower numbers appear first." },
    },
    seoField,
  ],
};
