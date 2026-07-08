import type { CollectionConfig } from "payload";
import { isAdmin, isStaff } from "@/access/roles";
import { createAuditHook } from "@/hooks/audit";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";

export const Activities: CollectionConfig = {
  slug: "activities",
  labels: COLLECTION_LABELS.activities,
  admin: {
    useAsTitle: "content",
    group: CMS_GROUPS.crm,
    defaultColumns: ["type", "company", "deal", "followUpDate", "isDone", "createdAt"],
  },
  access: {
    create: isStaff,
    read: isStaff,
    update: isStaff,
    delete: isAdmin,
  },
  hooks: {
    afterOperation: [createAuditHook("activities")],
  },
  fields: [
    { name: "deal", type: "relationship", relationTo: "deals" },
    { name: "company", type: "relationship", relationTo: "companies" },
    {
      name: "type",
      type: "select",
      defaultValue: "note",
      options: [
        { label: "Note", value: "note" },
        { label: "Call", value: "call" },
        { label: "Email", value: "email" },
        { label: "Meeting", value: "meeting" },
      ],
      admin: { position: "sidebar" },
    },
    { name: "content", type: "textarea", required: true },
    { name: "followUpDate", type: "date", admin: { position: "sidebar" } },
    { name: "isDone", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
  ],
  timestamps: true,
};
