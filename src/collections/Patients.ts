import type { CollectionConfig } from "payload";
import { isAdmin, isAdminOrReception, isClinicalStaffRead } from "@/access/roles";
import { generatePatientId } from "@/hooks/patient-id";
import { CMS_GROUPS } from "@/lib/cms-admin";

export const Patients: CollectionConfig = {
  slug: "patients",
  labels: {
    singular: { en: "Patient", tr: "Hasta" },
    plural: { en: "Patients", tr: "Hastalar" },
  },
  admin: {
    useAsTitle: "patientId",
    group: CMS_GROUPS.requests,
    defaultColumns: ["patientId", "firstName", "lastName", "phone", "createdAt"],
    description: "Merkezi hasta kaydı. Her hasta benzersiz bir SW-YYYY-NNNN ID alır.",
  },
  access: {
    create: isAdminOrReception,
    read: isClinicalStaffRead,
    update: isAdminOrReception,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [generatePatientId],
  },
  fields: [
    {
      name: "patientId",
      type: "text",
      unique: true,
      admin: {
        readOnly: true,
        description: "Otomatik oluşturulur — SW-YYYY-NNNN",
        position: "sidebar",
      },
    },
    {
      type: "row",
      fields: [
        { name: "firstName", type: "text", required: true, label: { en: "First name", tr: "Ad" } },
        { name: "lastName", type: "text", required: true, label: { en: "Last name", tr: "Soyad" } },
      ],
    },
    { name: "phone", type: "text", required: true, label: { en: "Phone", tr: "Telefon" } },
    { name: "email", type: "email", label: { en: "E-mail", tr: "E-posta" } },
    {
      name: "dateOfBirth",
      type: "date",
      label: { en: "Date of birth", tr: "Doğum tarihi" },
      admin: { position: "sidebar" },
    },
    {
      name: "nationalId",
      type: "text",
      label: { en: "National ID / Passport", tr: "TC Kimlik / Pasaport No" },
      admin: {
        position: "sidebar",
        description: "KVKK kapsamında koruma altında.",
      },
    },
    {
      name: "bloodType",
      type: "select",
      label: { en: "Blood type", tr: "Kan grubu" },
      options: ["A+", "A-", "B+", "B-", "AB+", "AB-", "0+", "0-"].map((v) => ({
        label: v,
        value: v,
      })),
      admin: { position: "sidebar" },
    },
    {
      name: "knownAllergies",
      type: "textarea",
      label: { en: "Known allergies", tr: "Bilinen alerjiler" },
      admin: { description: "KVKK kapsamında koruma altında." },
    },
    {
      name: "notes",
      type: "textarea",
      label: { en: "General notes", tr: "Genel notlar" },
    },
  ],
  timestamps: true,
};
