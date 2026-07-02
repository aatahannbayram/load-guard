import type { CollectionConfig } from "payload";
import { isAdmin, isAdminOrReception, isClinicalStaffRead } from "@/access/roles";
import { CMS_GROUPS } from "@/lib/cms-admin";

export const PatientFiles: CollectionConfig = {
  slug: "patient-files",
  labels: {
    singular: { en: "Patient File", tr: "Hasta Dosyası" },
    plural: { en: "Patient Files", tr: "Hasta Dosyaları" },
  },
  upload: {
    mimeTypes: ["image/*", "application/pdf"],
  },
  admin: {
    group: CMS_GROUPS.requests,
    defaultColumns: ["filename", "fileType", "patient", "updatedAt"],
    description: "Röntgen, film, onam formu ve diğer hasta belgeleri.",
  },
  access: {
    create: isAdminOrReception,
    read: isClinicalStaffRead,
    update: isAdminOrReception,
    delete: isAdmin,
  },
  fields: [
    {
      name: "fileType",
      type: "select",
      required: true,
      label: { en: "File type", tr: "Dosya türü" },
      options: [
        { label: "Röntgen", value: "xray" },
        { label: "Film", value: "film" },
        { label: "Hasta Onam Formu", value: "consent" },
        { label: "Diğer", value: "other" },
      ],
    },
    {
      name: "patient",
      type: "relationship",
      relationTo: "patients",
      label: { en: "Patient", tr: "Hasta" },
      admin: { position: "sidebar" },
    },
    {
      name: "appointmentRef",
      type: "relationship",
      relationTo: "appointments",
      label: { en: "Related appointment", tr: "İlgili randevu" },
      admin: { position: "sidebar" },
    },
    {
      name: "note",
      type: "text",
      label: { en: "Note", tr: "Not" },
    },
  ],
  timestamps: true,
};
