import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isAdminOrReception } from "@/access/roles";
import { createNotifyHook } from "@/hooks/notify";
import { createAuditHook } from "@/hooks/audit";

/** PATIENT DATA (KVKK/GDPR) — same protection model as Appointments. */
export const HealthTourismRequests: CollectionConfig = {
  slug: "health-tourism-requests",
  admin: {
    useAsTitle: "lastName",
    group: "Requests",
    defaultColumns: ["firstName", "lastName", "country", "phone", "status"],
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
        subject: "New health tourism request — See Well",
        heading: "New health tourism request",
      }),
    ],
    afterOperation: [createAuditHook("health-tourism-requests")],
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
    { name: "country", type: "text", required: true },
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
