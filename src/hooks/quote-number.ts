import type { CollectionBeforeChangeHook } from "payload";

/** Generates a unique quote number in the format LG-2026-0001 */
export const generateQuoteNo: CollectionBeforeChangeHook = async ({ data, operation, req }) => {
  if (operation !== "create" || data.quoteNo) return data;
  const year = new Date().getFullYear();
  const { totalDocs } = await req.payload.count({ collection: "quotes", req });
  const seq = String(totalDocs + 1).padStart(4, "0");
  return { ...data, quoteNo: `LG-${year}-${seq}` };
};
