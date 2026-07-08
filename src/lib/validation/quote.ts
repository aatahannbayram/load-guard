import { z } from "zod";
import { phoneDigitCount } from "@/lib/phone/countries";

const phoneField = z
  .string()
  .trim()
  .min(1)
  .max(32)
  .refine((value) => phoneDigitCount(value) >= 8 && phoneDigitCount(value) <= 16, {
    message: "Invalid phone",
  });

const baseFields = {
  name: z.string().trim().min(1).max(120),
  company: z.string().trim().min(1).max(160),
  country: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  phone: phoneField,
  productInterest: z.string().trim().max(160).optional(),
  containerVolume: z.string().trim().max(160).optional(),
  message: z.string().trim().max(2000).optional(),
  privacyConsent: z.boolean().refine((value) => value === true),
  website: z.string().max(0).optional(),
};

export const quoteFormClientSchema = z.object(baseFields);
export type QuoteFormClientInput = z.infer<typeof quoteFormClientSchema>;

export function formDataToQuoteObject(formData: FormData) {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;
  return {
    ...raw,
    privacyConsent: raw.privacyConsent === "on" || raw.privacyConsent === "true",
  };
}
