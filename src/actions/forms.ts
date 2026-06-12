"use server";

import { getPayloadClient } from "@/lib/payload";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  appointmentFormSchema,
  clientToServerAppointment,
  clientToServerHealthTourism,
  healthTourismFormSchema,
  type AppointmentFormClientInput,
  type AppointmentFormInput,
  type HealthTourismFormClientInput,
  type HealthTourismFormInput,
} from "@/lib/validation/forms";

export type FormActionState = {
  ok: boolean;
  messageKey?: "success" | "error" | "spam" | "rateLimit";
  fieldErrors?: Record<string, string[]>;
};

const spamResponse: FormActionState = { ok: true, messageKey: "success" };

function zodFieldErrors(error: { flatten: () => { fieldErrors: Record<string, string[]> } }) {
  return error.flatten().fieldErrors;
}

async function persistAppointment(data: AppointmentFormInput): Promise<FormActionState> {
  const { website, service, privacyConsent: _consent, ...fields } = data;
  if (website) return spamResponse;

  const rate = await checkRateLimit("appointment");
  if (!rate.ok) return { ok: false, messageKey: "rateLimit" };

  try {
    const payload = await getPayloadClient();
    await payload.create({
      collection: "appointments",
      data: {
        ...fields,
        email: fields.email || undefined,
        service: service ?? undefined,
        preferredDate: fields.preferredDate ?? undefined,
        message: fields.message || undefined,
        status: "new",
      },
    });
    return { ok: true, messageKey: "success" };
  } catch {
    return { ok: false, messageKey: "error" };
  }
}

async function persistHealthTourism(
  data: HealthTourismFormInput,
): Promise<FormActionState> {
  const { website, service, privacyConsent: _consent, ...fields } = data;
  if (website) return spamResponse;

  const rate = await checkRateLimit("health-tourism");
  if (!rate.ok) return { ok: false, messageKey: "rateLimit" };

  try {
    const payload = await getPayloadClient();
    await payload.create({
      collection: "health-tourism-requests",
      data: {
        ...fields,
        email: fields.email || undefined,
        service: service ?? undefined,
        preferredDate: fields.preferredDate ?? undefined,
        message: fields.message || undefined,
        status: "new",
      },
    });
    return { ok: true, messageKey: "success" };
  } catch {
    return { ok: false, messageKey: "error" };
  }
}

export async function submitAppointmentData(
  input: unknown,
): Promise<FormActionState> {
  const parsed = appointmentFormSchema.safeParse(
    typeof input === "object" && input !== null
      ? clientToServerAppointment(input as AppointmentFormClientInput)
      : input,
  );
  if (!parsed.success) {
    return {
      ok: false,
      messageKey: "error",
      fieldErrors: zodFieldErrors(parsed.error),
    };
  }
  return persistAppointment(parsed.data);
}

export async function submitHealthTourismData(
  input: unknown,
): Promise<FormActionState> {
  const parsed = healthTourismFormSchema.safeParse(
    typeof input === "object" && input !== null
      ? clientToServerHealthTourism(input as HealthTourismFormClientInput)
      : input,
  );
  if (!parsed.success) {
    return {
      ok: false,
      messageKey: "error",
      fieldErrors: zodFieldErrors(parsed.error),
    };
  }
  return persistHealthTourism(parsed.data);
}

/** @deprecated Prefer submitAppointmentData with react-hook-form */
export async function submitAppointment(
  _prev: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  const { formDataToObject } = await import("@/lib/validation/forms");
  return submitAppointmentData(formDataToObject(formData));
}

/** @deprecated Prefer submitHealthTourismData with react-hook-form */
export async function submitHealthTourismRequest(
  _prev: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  const { formDataToObject } = await import("@/lib/validation/forms");
  return submitHealthTourismData(formDataToObject(formData));
}
