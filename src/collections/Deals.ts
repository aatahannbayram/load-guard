import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isStaff } from "@/access/roles";
import { createAuditHook } from "@/hooks/audit";
import { createNotifyHook } from "@/hooks/notify";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";

export const Deals: CollectionConfig = {
  slug: "deals",
  labels: COLLECTION_LABELS.deals,
  admin: {
    useAsTitle: "title",
    group: CMS_GROUPS.crm,
    defaultColumns: ["title", "company", "stage", "valueUsd", "costUsd", "containerCount", "createdAt"],
  },
  access: {
    create: anyone,
    read: isStaff,
    update: isStaff,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [
      createNotifyHook({
        subject: "New quote request | Load Guard Solutions",
        heading: "New quote request",
        buildRows: (doc) => [
          ["Deal", doc.title],
          ["Value (USD)", doc.valueUsd],
          ["Containers", doc.containerCount],
          ["Incoterm", doc.incoterm],
          ["Source", doc.source],
        ],
      }),
    ],
    afterOperation: [createAuditHook("deals")],
  },
  fields: [
    { name: "company", type: "relationship", relationTo: "companies", required: true },
    { name: "contact", type: "relationship", relationTo: "contacts" },
    { name: "title", type: "text", required: true },
    {
      name: "stage",
      type: "select",
      defaultValue: "inquiry",
      options: [
        { label: "Inquiry", value: "inquiry" },
        { label: "Qualified", value: "qualified" },
        { label: "Sample / Quote", value: "sample_quote" },
        { label: "Negotiation", value: "negotiation" },
        { label: "Won", value: "won" },
        { label: "Lost", value: "lost" },
      ],
      admin: { position: "sidebar" },
    },
    {
      type: "row",
      fields: [
        { name: "valueUsd", type: "number", label: "Sale price (USD)", admin: { step: 1 } },
        { name: "costUsd", type: "number", label: "Cost price (USD)", admin: { step: 1 } },
        { name: "containerCount", type: "number", label: "Container count" },
      ],
    },
    {
      name: "incoterm",
      type: "select",
      options: ["EXW", "FOB", "CFR", "CIF", "DAP", "DDP"].map((v) => ({ label: v, value: v })),
    },
    { name: "expectedCloseDate", type: "date", admin: { position: "sidebar" } },
    {
      name: "source",
      type: "select",
      defaultValue: "web",
      options: [
        { label: "Website form", value: "web" },
        { label: "Phone", value: "phone" },
        { label: "Email", value: "email" },
        { label: "Referral", value: "referral" },
      ],
      admin: { position: "sidebar" },
    },
  ],
  timestamps: true,
};
