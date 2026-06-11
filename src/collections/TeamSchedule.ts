import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isAdminOrEditor } from "@/access/roles";

export const TeamSchedule: CollectionConfig = {
  slug: "team-schedule",
  admin: {
    useAsTitle: "title",
    group: "Content",
    description: "Weekly availability templates, linked from doctor profiles.",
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
      admin: { description: "e.g. “Dr. Rubin Topi — weekly schedule”" },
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
