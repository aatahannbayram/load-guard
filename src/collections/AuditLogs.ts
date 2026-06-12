import type { CollectionConfig } from "payload";
import { isAdmin } from "@/access/roles";
import { CMS_GROUPS } from "@/lib/cms-admin";

/**
 * Immutable audit trail for patient-data access (GDPR/KVKK).
 * Created internally by hooks, never via the public API.
 */
export const AuditLogs: CollectionConfig = {
  slug: "audit-logs",
  labels: { singular: "Denetim kaydı", plural: "Denetim kayıtları" },
  admin: {
    group: CMS_GROUPS.system,
    defaultColumns: ["collectionName", "operation", "userEmail", "createdAt"],
    description: "Hasta verisi erişim günlüğü (salt okunur).",
  },
  access: {
    read: isAdmin,
    create: () => false, // only via Local API from hooks (access bypassed)
    update: () => false,
    delete: () => false,
  },
  fields: [
    { name: "collectionName", type: "text", required: true, index: true },
    { name: "operation", type: "text", required: true },
    { name: "user", type: "relationship", relationTo: "users" },
    { name: "userEmail", type: "text" },
    { name: "documentIds", type: "text" },
  ],
  timestamps: true,
};
