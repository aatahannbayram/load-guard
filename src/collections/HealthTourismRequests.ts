import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isAdminOrReception } from "@/access/roles";
import { createNotifyHook } from "@/hooks/notify";
import { createAuditHook } from "@/hooks/audit";
import {
  HEALTH_TOURISM_PII_FIELDS,
  createPiiDecryptHook,
  createPiiEncryptHook,
} from "@/hooks/pii-encryption";
import { crmFields, financialFields } from "@/collections/shared/clinic-request-fields";
import { CMS_GROUPS } from "@/lib/cms-admin";

/** PATIENT DATA (KVKK/GDPR), same protection model as Appointments. */
export const HealthTourismRequests: CollectionConfig = {
  slug: "health-tourism-requests",
  labels: { singular: "Sağlık turizmi talebi", plural: "Sağlık turizmi talepleri" },
  admin: {
    useAsTitle: "lastName",
    group: CMS_GROUPS.requests,
    defaultColumns: ["firstName", "lastName", "country", "phone", "status"],
    description: "Hasta verisi, KVKK/GDPR kapsamında erişim kayıt altına alınır.",
  },
  access: {
    create: anyone,
    read: isAdminOrReception,
    update: isAdminOrReception,
    delete: isAdmin,
  },
  disableDuplicate: true,
  hooks: {
    beforeChange: [createPiiEncryptHook(HEALTH_TOURISM_PII_FIELDS)],
    afterRead: [createPiiDecryptHook(HEALTH_TOURISM_PII_FIELDS)],
    afterChange: [
      createNotifyHook({
        subject: "New health tourism request | See Well",
        heading: "New health tourism request",
        piiFields: HEALTH_TOURISM_PII_FIELDS,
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
      name: "source",
      type: "select",
      defaultValue: "web",
      options: [
        { label: "Website form", value: "web" },
        { label: "Phone", value: "phone" },
        { label: "Referral", value: "referral" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "assignedDoctor",
      type: "relationship",
      relationTo: "doctors",
      admin: { position: "sidebar" },
    },
    {
      name: "travelWindow",
      type: "text",
      admin: {
        description: "Planned travel dates (e.g. 15–20 June 2026).",
      },
    },
    {
      name: "needsTranslator",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar" },
    },
    {
      name: "accommodationNeeded",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar" },
    },
    {
      name: "internalNotes",
      type: "textarea",
      admin: {
        position: "sidebar",
        description: "Internal coordination notes, GDPR/KVKK protected.",
      },
    },
    {
      name: "scheduledTime",
      type: "text",
      admin: {
        description: "Planned arrival time (e.g. 09:30).",
        position: "sidebar",
      },
    },
    {
      name: "carePhase",
      type: "select",
      defaultValue: "intake",
      options: [
        { label: "Intake / Kayıt", value: "intake" },
        { label: "Pre-op / Hazırlık", value: "pre-op" },
        { label: "Operation / Operasyon", value: "operation" },
        { label: "Post-op / Taburcu öncesi", value: "post-op" },
        { label: "Follow-up / Kontrol", value: "follow-up" },
        { label: "Completed / Tamamlandı", value: "completed" },
      ],
      admin: { position: "sidebar" },
    },
    { name: "operationReason", type: "text" },
    { name: "allergies", type: "textarea" },
    { name: "clinicalNotes", type: "textarea" },
    { name: "clinicalOutcome", type: "textarea" },
    ...financialFields,
    ...crmFields,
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
