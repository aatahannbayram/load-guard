import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isStaff } from "@/access/roles";
import { createAuditHook } from "@/hooks/audit";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";

export const Contacts: CollectionConfig = {
  slug: "contacts",
  labels: COLLECTION_LABELS.contacts,
  admin: {
    useAsTitle: "name",
    group: CMS_GROUPS.crm,
    defaultColumns: ["name", "company", "role", "email", "phone"],
  },
  access: {
    create: anyone,
    read: isStaff,
    update: isStaff,
    delete: isAdmin,
  },
  hooks: {
    afterOperation: [createAuditHook("contacts")],
  },
  fields: [
    { name: "company", type: "relationship", relationTo: "companies" },
    { name: "name", type: "text", required: true },
    { name: "role", type: "text", label: "Job title" },
    { name: "email", type: "email" },
    { name: "phone", type: "text" },
    { name: "whatsapp", type: "text" },
  ],
  timestamps: true,
};
