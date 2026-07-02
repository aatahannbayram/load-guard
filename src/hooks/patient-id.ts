import type { CollectionBeforeChangeHook } from "payload";

/** SW-2026-0001 formatında otomatik unique hasta ID üretir */
export const generatePatientId: CollectionBeforeChangeHook = async ({ data, operation, req }) => {
  if (operation !== "create" || data.patientId) return data;
  const year = new Date().getFullYear();
  const { totalDocs } = await req.payload.count({ collection: "patients", req });
  const seq = String(totalDocs + 1).padStart(4, "0");
  return { ...data, patientId: `SW-${year}-${seq}` };
};
