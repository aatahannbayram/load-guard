import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isAdminOrEditor } from "@/access/roles";
import { CMS_GROUPS } from "@/lib/cms-admin";

export const TeamSchedule: CollectionConfig = {
  slug: "team-schedule",
  labels: { singular: "Ekip programı", plural: "Ekip programları" },
  admin: {
    useAsTitle: "title",
    group: CMS_GROUPS.content,
    description: "Haftalık müsaitlik şablonları, doktor profillerine bağlanır.",
  },
  access: {
    read: anyone,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      admin: { description: "e.g. “Dr. Rubin Topi, weekly schedule”" },
    },
    {
      name: "entries",
      type: "array",
      fields: [
        {
          name: "day",
          type: "select",
          required: true,
          options: [
            { label: "Monday", value: "monday" },
            { label: "Tuesday", value: "tuesday" },
            { label: "Wednesday", value: "wednesday" },
            { label: "Thursday", value: "thursday" },
            { label: "Friday", value: "friday" },
            { label: "Saturday", value: "saturday" },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "from", type: "text", required: true, admin: { placeholder: "09:00" } },
            { name: "to", type: "text", required: true, admin: { placeholder: "19:30" } },
          ],
        },
        { name: "note", type: "text", localized: true },
      ],
    },
  ],
};
