import type { CollectionConfig } from "payload";
import { isAdmin, isStaff } from "@/access/roles";
import { createAuditHook } from "@/hooks/audit";
import { generateQuoteNo } from "@/hooks/quote-number";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";

export const Quotes: CollectionConfig = {
  slug: "quotes",
  labels: COLLECTION_LABELS.quotes,
  admin: {
    useAsTitle: "quoteNo",
    group: CMS_GROUPS.crm,
    defaultColumns: ["quoteNo", "deal", "amount", "currency", "status", "validUntil"],
  },
  access: {
    create: isStaff,
    read: isStaff,
    update: isStaff,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [generateQuoteNo],
    afterOperation: [createAuditHook("quotes")],
  },
  fields: [
    {
      name: "quoteNo",
      type: "text",
      unique: true,
      admin: { readOnly: true, description: "Auto-generated — LG-YYYY-NNNN", position: "sidebar" },
    },
    { name: "deal", type: "relationship", relationTo: "deals", required: true },
    {
      type: "row",
      fields: [
        { name: "amount", type: "number", admin: { step: 0.01 } },
        {
          name: "currency",
          type: "select",
          defaultValue: "usd",
          options: [
            { label: "USD ($)", value: "usd" },
            { label: "EUR (€)", value: "eur" },
            { label: "TRY (₺)", value: "try" },
          ],
        },
      ],
    },
    { name: "validUntil", type: "date" },
    { name: "pdfFile", type: "relationship", relationTo: "documents" },
    {
      name: "status",
      type: "select",
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Sent", value: "sent" },
        { label: "Accepted", value: "accepted" },
        { label: "Rejected", value: "rejected" },
        { label: "Expired", value: "expired" },
      ],
      admin: { position: "sidebar" },
    },
  ],
  timestamps: true,
};
