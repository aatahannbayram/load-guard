import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isAdminOrReception, isClinicalStaffRead } from "@/access/roles";
import { createNotifyHook } from "@/hooks/notify";
import { createAuditHook } from "@/hooks/audit";
import {
  APPOINTMENT_PII_FIELDS,
  createPiiDecryptHook,
  createPiiEmailValidateHook,
  createPiiEncryptHook,
} from "@/hooks/pii-encryption";
import { crmFields, financialFields } from "@/collections/shared/clinic-request-fields";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";
import { piiEmailField } from "@/fields/pii-email";

/**
 * PATIENT DATA (KVKK/GDPR):
 * - Public can only CREATE (form submission), never read.
 * - Read/update restricted to admin + reception; all access is audit-logged.
 * - Excluded from any public-facing API usage by access control.
 */
export const Appointments: CollectionConfig = {
  slug: "appointments",
  labels: COLLECTION_LABELS.appointments,
  admin: {
    useAsTitle: "lastName",
    group: CMS_GROUPS.requests,
    defaultColumns: ["firstName", "lastName", "phone", "service", "preferredDate", "source", "status"],
    description: "Hasta verisi, KVKK/GDPR kapsamında erişim kayıt altına alınır.",
  },
  access: {
    create: anyone,
    read: isClinicalStaffRead,
    update: isAdminOrReception,
    delete: isAdmin,
  },
  disableDuplicate: true,
  hooks: {
    beforeValidate: [createPiiEmailValidateHook()],
    beforeChange: [createPiiEncryptHook(APPOINTMENT_PII_FIELDS)],
    afterRead: [createPiiDecryptHook(APPOINTMENT_PII_FIELDS)],
    afterChange: [
      createNotifyHook({
        subject: "New appointment request | See Well",
        heading: "New appointment request",
        piiFields: APPOINTMENT_PII_FIELDS,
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
    piiEmailField,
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
        { label: "Walk-in", value: "walk-in" },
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
      name: "panelNotes",
      type: "textarea",
      admin: {
        position: "sidebar",
        description: "Internal notes, not visible to patients.",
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
    { name: "operationReason", type: "text", admin: { description: "Procedure / indication." } },
    {
      name: "allergies",
      type: "textarea",
      admin: { description: "Known allergies, KVKK protected." },
    },
    {
      name: "clinicalNotes",
      type: "textarea",
      admin: { description: "Clinical notes for care team." },
    },
      {
        name: "clinicalOutcome",
        type: "textarea",
        admin: { description: "Results / outcome summary." },
      },
      {
        type: "collapsible",
        label: "Memnuniyet",
        admin: { initCollapsed: true },
        fields: [
          {
            name: "patientSatisfaction",
            type: "number",
            min: 1,
            max: 5,
            admin: {
              description: "Hasta memnuniyet puanı (1–5).",
              step: 1,
            },
          },
          {
            name: "patientFeedback",
            type: "textarea",
            admin: { description: "Hasta geri bildirimi / yorum." },
          },
        ],
      },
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
