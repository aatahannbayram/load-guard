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

const optionalEmailClient = z
  .string()
  .trim()
  .optional()
  .refine((value) => !value || z.string().email().safeParse(value).success, {
    message: "Invalid email",
  });

const clientBaseFields = {
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  phone: phoneField,
  email: optionalEmailClient,
  service: z.string().optional(),
  preferredDate: z.string().optional(),
  message: z.string().trim().max(2000).optional(),
  privacyConsent: z.boolean().refine((value) => value === true),
  website: z.string().max(0).optional(),
};

export const appointmentFormClientSchema = z.object(clientBaseFields);

export const healthTourismFormClientSchema = z.object({
  ...clientBaseFields,
  country: z.string().trim().min(2).max(80),
});

export type AppointmentFormClientInput = z.infer<typeof appointmentFormClientSchema>;
export type HealthTourismFormClientInput = z.infer<typeof healthTourismFormClientSchema>;

const optionalEmail = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
  z.string().email().optional(),
);

const optionalServiceId = z.preprocess(
  (value) => {
    if (value === undefined || value === null || value === "") return undefined;
    const id = Number(value);
    return Number.isFinite(id) ? id : undefined;
  },
  z.number().optional(),
);

const optionalDate = z.preprocess(
  (value) => (typeof value === "string" && value.trim() ? value : undefined),
  z.string().optional(),
);

const serverBaseFields = {
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  phone: phoneField,
  email: optionalEmail,
  service: optionalServiceId,
  preferredDate: optionalDate,
  message: z.string().trim().max(2000).optional(),
  privacyConsent: z.boolean().refine((value) => value === true),
  website: z.string().max(0).optional(),
};

export const appointmentFormSchema = z.object(serverBaseFields);

export const healthTourismFormSchema = z.object({
  ...serverBaseFields,
  country: z.string().trim().min(2).max(80),
});

export type AppointmentFormInput = z.infer<typeof appointmentFormSchema>;
export type HealthTourismFormInput = z.infer<typeof healthTourismFormSchema>;

export function formDataToObject(formData: FormData) {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;
  return {
    ...raw,
    privacyConsent: raw.privacyConsent === "on" || raw.privacyConsent === "true",
  };
}

export function clientToServerAppointment(data: AppointmentFormClientInput) {
  return {
    ...data,
    email: data.email?.trim() || undefined,
    service: data.service?.trim() ? Number(data.service) : undefined,
    preferredDate: data.preferredDate?.trim() || undefined,
    message: data.message?.trim() || undefined,
  };
}

export function clientToServerHealthTourism(data: HealthTourismFormClientInput) {
  return {
    ...clientToServerAppointment(data),
    country: data.country.trim(),
  };
}
