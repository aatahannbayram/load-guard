import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isStaff } from "@/access/roles";
import { createAuditHook } from "@/hooks/audit";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";

export const Companies: CollectionConfig = {
  slug: "companies",
  labels: COLLECTION_LABELS.companies,
  admin: {
    useAsTitle: "name",
    group: CMS_GROUPS.crm,
    defaultColumns: ["name", "country", "industry", "website", "createdAt"],
  },
  access: {
    create: anyone,
    read: isStaff,
    update: isStaff,
    delete: isAdmin,
  },
  hooks: {
    afterOperation: [createAuditHook("companies")],
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "country", type: "text" },
    { name: "industry", type: "text" },
    { name: "website", type: "text" },
    { name: "notes", type: "textarea" },
  ],
  timestamps: true,
};
