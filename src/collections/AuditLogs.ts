import type { CollectionConfig } from "payload";
import { isAdmin } from "@/access/roles";

/**
 * Immutable audit trail for patient-data access (GDPR/KVKK).
 * Created internally by hooks — never via the public API.
 */
export const AuditLogs: CollectionConfig = {
  slug: "audit-logs",
  admin: {
    group: "System",
    defaultColumns: ["collectionName", "operation", "userEmail", "createdAt"],
    description: "Read-only access log for patient data.",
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
