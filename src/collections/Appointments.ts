import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isAdminOrReception } from "@/access/roles";
import { createNotifyHook } from "@/hooks/notify";
import { createAuditHook } from "@/hooks/audit";

/**
 * PATIENT DATA (KVKK/GDPR):
 * - Public can only CREATE (form submission) — never read.
 * - Read/update restricted to admin + reception; all access is audit-logged.
 * - Excluded from any public-facing API usage by access control.
 */
export const Appointments: CollectionConfig = {
  slug: "appointments",
  admin: {
    useAsTitle: "lastName",
    group: "Requests",
    defaultColumns: ["firstName", "lastName", "phone", "service", "preferredDate", "status"],
    description: "Patient data — access is logged for GDPR/KVKK compliance.",
  },
  access: {
    create: anyone,
    read: isAdminOrReception,
    update: isAdminOrReception,
    delete: isAdmin,
  },
  disableDuplicate: true,
  hooks: {
    afterChange: [
      createNotifyHook({
        subject: "New appointment request — See Well",
        heading: "New appointment request",
      }),
    ],
    afterOperation: [createAuditHook("appointments")],
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "firstName", type: "text", required: true },
        { name: "lastName", type: "text", required: true },
      ],
    },
    { name: "phone", type: "text", required: true },
    { name: "email", type: "email" },
    {
      name: "service",
      type: "relationship",
      relationTo: "services",
    },
    { name: "preferredDate", type: "date" },
    { name: "message", type: "textarea" },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "new",
      options: [
        { label: "New", value: "new" },
        { label: "Confirmed", value: "confirmed" },
        { label: "Cancelled", value: "cancelled" },
      ],
      admin: { position: "sidebar" },
    },
  ],
  timestamps: true,
};
