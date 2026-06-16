"use server";

import { revalidatePath } from "next/cache";
import { ValidationError } from "payload";
import { z } from "zod";
import { getPanelPayloadReq } from "@/lib/panel/auth";
import type { User } from "@/payload-types";

const carePhaseSchema = z.enum([
  "intake",
  "pre-op",
  "operation",
  "post-op",
  "follow-up",
  "completed",
]);

const phoneBookingSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().min(5),
  email: z.union([z.literal(""), z.string().email()]).optional(),
  serviceId: z.coerce.number().optional(),
  preferredDate: z.string().min(1),
  assignedDoctorId: z.coerce.number().optional(),
  panelNotes: z.string().optional(),
  scheduledTime: z.string().optional(),
  operationReason: z.string().optional(),
  allergies: z.string().optional(),
  carePhase: carePhaseSchema.optional(),
  status: z.enum(["new", "confirmed"]).default("confirmed"),
});

export type PanelActionState = {
  ok: boolean;
  message?: string;
  id?: number;
};

function panelActionErrorMessage(error: unknown): string {
  if (error instanceof ValidationError) {
    const fields = error.data.errors
      .map((entry) => entry.path?.split(".").pop() ?? entry.label)
      .filter(Boolean);
    if (fields.length) {
      return `Geçersiz alan: ${fields.join(", ")}`;
    }
  }
  return error instanceof Error ? error.message : "Kayıt başarısız.";
}

function assertReception(user: User | null) {
  if (!user || (user.role !== "admin" && user.role !== "reception")) {
    throw new Error("Unauthorized");
  }
}

async function auditPanelAction(
  payload: Awaited<ReturnType<typeof getPanelPayloadReq>>["payload"],
  req: Awaited<ReturnType<typeof getPanelPayloadReq>>["req"],
  meta: { operation: string; detail: string },
) {
  try {
    await payload.create({
      collection: "audit-logs",
      data: {
        collectionName: "panel-actions",
        operation: meta.operation,
        user: req.user?.id ?? null,
        userEmail: (req.user as { email?: string } | null)?.email ?? "unknown",
        documentIds: meta.detail,
      },
      req,
      overrideAccess: true,
    });
  } catch {
    // non-blocking
  }
}

export async function createPhoneAppointment(
  input: z.infer<typeof phoneBookingSchema>,
): Promise<PanelActionState> {
  try {
    const parsed = phoneBookingSchema.parse(input);
    const { payload, req, user } = await getPanelPayloadReq();
    assertReception(user);

    const doc = await payload.create({
      collection: "appointments",
      data: {
        firstName: parsed.firstName,
        lastName: parsed.lastName,
        phone: parsed.phone,
        email: parsed.email?.trim() || undefined,
        service: parsed.serviceId,
        preferredDate: parsed.preferredDate,
        assignedDoctor: parsed.assignedDoctorId,
        panelNotes: parsed.panelNotes,
        scheduledTime: parsed.scheduledTime || undefined,
        operationReason: parsed.operationReason || undefined,
        allergies: parsed.allergies || undefined,
        carePhase: parsed.carePhase ?? "intake",
        source: "phone",
        status: parsed.status,
      },
      req,
    });

    await auditPanelAction(payload, req, {
      operation: "create",
      detail: `phone-appointment:${doc.id};patient=${parsed.firstName} ${parsed.lastName};phone=${parsed.phone}`,
    });

    revalidatePath("/panel");
    revalidatePath("/panel/booking");
    revalidatePath("/panel/operations");
    revalidatePath("/panel/patients");
    revalidatePath("/panel/revenue");

    return { ok: true, message: "Randevu kaydedildi.", id: doc.id };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Kayıt başarısız.",
    };
  }
}

const assignDoctorSchema = z.object({
  collection: z.enum(["appointments", "health-tourism-requests"]),
  id: z.coerce.number(),
  doctorId: z.coerce.number().nullable(),
});

export async function assignDoctorToRequest(
  input: z.infer<typeof assignDoctorSchema>,
): Promise<PanelActionState> {
  try {
    const parsed = assignDoctorSchema.parse(input);
    const { payload, req, user } = await getPanelPayloadReq();
    assertReception(user);

    await payload.update({
      collection: parsed.collection,
      id: parsed.id,
      data: { assignedDoctor: parsed.doctorId },
      req,
    });

    await auditPanelAction(payload, req, {
      operation: "update",
      detail: `assign-doctor:${parsed.collection}:${parsed.id}:${parsed.doctorId ?? "none"}`,
    });

    revalidatePath("/panel");
    revalidatePath("/panel/operations");
    revalidatePath("/panel/requests");

    return { ok: true, message: "Doktor ataması güncellendi." };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Atama başarısız.",
    };
  }
}

const clinicalUpdateSchema = z.object({
  collection: z.enum(["appointments", "health-tourism-requests"]),
  id: z.coerce.number(),
  assignedDoctorId: z.coerce.number().nullable().optional(),
  scheduledTime: z.string().optional(),
  operationReason: z.string().optional(),
  allergies: z.string().optional(),
  clinicalNotes: z.string().optional(),
  clinicalOutcome: z.string().optional(),
  carePhase: carePhaseSchema.optional(),
  quotedPrice: z.coerce.number().nullable().optional(),
  doctorPayout: z.coerce.number().nullable().optional(),
  otherCosts: z.coerce.number().nullable().optional(),
  currency: z.enum(["eur", "usd", "try", "all"]).optional(),
  paymentStatus: z.enum(["unpaid", "partial", "paid"]).optional(),
  leadStage: z
    .enum(["inquiry", "contacted", "qualified", "proposal", "won", "lost"])
    .optional(),
  leadPriority: z.enum(["low", "normal", "high"]).optional(),
  followUpDate: z.string().nullable().optional(),
  crmNotes: z.string().optional(),
  patientSatisfaction: z.coerce.number().min(1).max(5).nullable().optional(),
  patientFeedback: z.string().optional(),
});

export async function updatePatientClinical(
  input: z.infer<typeof clinicalUpdateSchema>,
): Promise<PanelActionState> {
  try {
    const parsed = clinicalUpdateSchema.parse(input);
    const { payload, req, user } = await getPanelPayloadReq();
    assertReception(user);

    const data: Record<string, unknown> = {};
    if (parsed.assignedDoctorId !== undefined) data.assignedDoctor = parsed.assignedDoctorId;
    if (parsed.scheduledTime !== undefined) data.scheduledTime = parsed.scheduledTime;
    if (parsed.operationReason !== undefined) data.operationReason = parsed.operationReason;
    if (parsed.allergies !== undefined) data.allergies = parsed.allergies;
    if (parsed.clinicalNotes !== undefined) data.clinicalNotes = parsed.clinicalNotes;
    if (parsed.clinicalOutcome !== undefined) data.clinicalOutcome = parsed.clinicalOutcome;
    if (parsed.carePhase !== undefined) data.carePhase = parsed.carePhase;
    if (parsed.quotedPrice !== undefined) data.quotedPrice = parsed.quotedPrice;
    if (parsed.doctorPayout !== undefined) data.doctorPayout = parsed.doctorPayout;
    if (parsed.otherCosts !== undefined) data.otherCosts = parsed.otherCosts;
    if (parsed.currency !== undefined) data.currency = parsed.currency;
    if (parsed.paymentStatus !== undefined) data.paymentStatus = parsed.paymentStatus;
    if (parsed.leadStage !== undefined) data.leadStage = parsed.leadStage;
    if (parsed.leadPriority !== undefined) data.leadPriority = parsed.leadPriority;
    if (parsed.followUpDate !== undefined) data.followUpDate = parsed.followUpDate;
    if (parsed.crmNotes !== undefined) data.crmNotes = parsed.crmNotes;
    if (parsed.patientSatisfaction !== undefined)
      data.patientSatisfaction = parsed.patientSatisfaction;
    if (parsed.patientFeedback !== undefined) data.patientFeedback = parsed.patientFeedback;

    await payload.update({
      collection: parsed.collection,
      id: parsed.id,
      data,
      req,
    });

    await auditPanelAction(payload, req, {
      operation: "update",
      detail: `clinical:${parsed.collection}:${parsed.id}`,
    });

    revalidatePath("/panel");
    revalidatePath("/panel/operations");
    revalidatePath("/panel/booking");
    revalidatePath("/panel/doctors");
    revalidatePath("/panel/leads");
    revalidatePath("/panel/patients");
    revalidatePath("/panel/revenue");

    return { ok: true, message: "Hasta kaydı güncellendi." };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Güncelleme başarısız.",
    };
  }
}

const leadStageSchema = z.object({
  collection: z.enum(["appointments", "health-tourism-requests"]),
  id: z.coerce.number(),
  leadStage: z.enum(["inquiry", "contacted", "qualified", "proposal", "won", "lost"]),
});

export async function updateLeadStage(
  input: z.infer<typeof leadStageSchema>,
): Promise<PanelActionState> {
  try {
    const parsed = leadStageSchema.parse(input);
    const { payload, req, user } = await getPanelPayloadReq();
    assertReception(user);

    await payload.update({
      collection: parsed.collection,
      id: parsed.id,
      data: { leadStage: parsed.leadStage },
      req,
    });

    revalidatePath("/panel/leads");
    revalidatePath("/panel");

    return { ok: true, message: "Lead aşaması güncellendi." };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Güncelleme başarısız.",
    };
  }
}

const logContactSchema = z.object({
  collection: z.enum(["appointments", "health-tourism-requests"]),
  id: z.coerce.number(),
  method: z.enum(["call", "whatsapp", "email"]),
});

const methodLabels = { call: "Telefon araması", whatsapp: "WhatsApp", email: "E-posta" };

export async function logLeadContact(
  input: z.infer<typeof logContactSchema>,
): Promise<PanelActionState> {
  try {
    const parsed = logContactSchema.parse(input);
    const { payload, req, user } = await getPanelPayloadReq();
    assertReception(user);

    const existing = await payload.findByID({
      collection: parsed.collection,
      id: parsed.id,
      req,
      depth: 0,
    });

    const stamp = new Date().toLocaleString("tr-TR");
    const noteLine = `[${stamp}] ${methodLabels[parsed.method]} başlatıldı.`;
    const prevNotes =
      typeof existing.crmNotes === "string" ? existing.crmNotes.trim() : "";
    const crmNotes = prevNotes ? `${prevNotes}\n${noteLine}` : noteLine;

    const data: Record<string, unknown> = { crmNotes };
    if ((existing.leadStage ?? "inquiry") === "inquiry") {
      data.leadStage = "contacted";
    }

    await payload.update({
      collection: parsed.collection,
      id: parsed.id,
      data,
      req,
    });

    revalidatePath("/panel/leads");
    revalidatePath("/panel");

    return { ok: true };
  } catch {
    return { ok: false };
  }
}

const manualLeadSchema = z.object({
  leadType: z.enum(["appointment", "health-tourism"]),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().min(5),
  email: z.union([z.literal(""), z.string().email()]).optional(),
  country: z.string().optional(),
  serviceId: z.coerce.number().optional(),
  preferredDate: z.string().optional(),
  source: z.enum(["phone", "walk-in", "referral"]).default("phone"),
  leadPriority: z.enum(["low", "normal", "high"]).default("normal"),
  quotedPrice: z.coerce.number().optional(),
  crmNotes: z.string().optional(),
  message: z.string().optional(),
});

export async function createManualLead(
  input: z.infer<typeof manualLeadSchema>,
): Promise<PanelActionState> {
  try {
    const parsed = manualLeadSchema.parse(input);
    const { payload, req, user } = await getPanelPayloadReq();
    assertReception(user);

    if (parsed.leadType === "health-tourism") {
      if (!parsed.country?.trim()) {
        return { ok: false, message: "Sağlık turizmi için ülke zorunludur." };
      }

      const doc = await payload.create({
        collection: "health-tourism-requests",
        data: {
          firstName: parsed.firstName,
          lastName: parsed.lastName,
          phone: parsed.phone,
          email: parsed.email?.trim() || undefined,
          country: parsed.country,
          service: parsed.serviceId,
          preferredDate: parsed.preferredDate || undefined,
          message: parsed.message || undefined,
          source: parsed.source === "walk-in" ? "phone" : parsed.source,
          status: "new",
          leadStage: "inquiry",
          leadPriority: parsed.leadPriority,
          quotedPrice: parsed.quotedPrice,
          crmNotes: parsed.crmNotes || "Panel üzerinden manuel kayıt.",
        },
        req,
      });

      await auditPanelAction(payload, req, {
        operation: "create",
        detail: `manual-health-tourism:${doc.id}`,
      });

      revalidatePath("/panel/leads");
      revalidatePath("/panel/patients");
      revalidatePath("/panel/revenue");
      revalidatePath("/panel/health-tourism");

      return { ok: true, message: "Sağlık turizmi lead'i eklendi.", id: doc.id };
    }

    const doc = await payload.create({
      collection: "appointments",
      data: {
        firstName: parsed.firstName,
        lastName: parsed.lastName,
        phone: parsed.phone,
        email: parsed.email?.trim() || undefined,
        service: parsed.serviceId,
        preferredDate: parsed.preferredDate || new Date().toISOString().slice(0, 10),
        source: parsed.source === "referral" ? "phone" : parsed.source,
        status: "new",
        leadStage: "inquiry",
        leadPriority: parsed.leadPriority,
        quotedPrice: parsed.quotedPrice,
        crmNotes: parsed.crmNotes || "Panel üzerinden manuel kayıt.",
        panelNotes: parsed.message,
        carePhase: "intake",
      },
      req,
    });

    await auditPanelAction(payload, req, {
      operation: "create",
      detail: `manual-appointment:${doc.id}`,
    });

    revalidatePath("/panel/leads");
    revalidatePath("/panel/patients");
    revalidatePath("/panel/revenue");
    revalidatePath("/panel/appointments");
    revalidatePath("/panel/booking");

    return { ok: true, message: "Lead / randevu eklendi.", id: doc.id };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Kayıt başarısız.",
    };
  }
}

const manualPatientSchema = z.object({
  patientType: z.enum(["appointment", "health-tourism"]),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().min(5),
  email: z.union([z.literal(""), z.string().email()]).optional(),
  country: z.string().optional(),
  serviceId: z.coerce.number().optional(),
  assignedDoctorId: z.coerce.number().optional(),
  preferredDate: z.string().optional(),
  source: z.enum(["phone", "walk-in"]).default("walk-in"),
  carePhase: carePhaseSchema.default("intake"),
  operationReason: z.string().optional(),
  allergies: z.string().optional(),
  clinicalNotes: z.string().optional(),
  quotedPrice: z.coerce.number().optional(),
  doctorPayout: z.coerce.number().optional(),
});

export async function createManualPatient(
  input: z.infer<typeof manualPatientSchema>,
): Promise<PanelActionState> {
  try {
    const parsed = manualPatientSchema.parse(input);
    const { payload, req, user } = await getPanelPayloadReq();
    assertReception(user);

    const baseClinical = {
      operationReason: parsed.operationReason || undefined,
      allergies: parsed.allergies || undefined,
      clinicalNotes: parsed.clinicalNotes || "Panel üzerinden manuel hasta kaydı.",
      carePhase: parsed.carePhase,
      assignedDoctor: parsed.assignedDoctorId,
      quotedPrice: parsed.quotedPrice,
      doctorPayout: parsed.doctorPayout,
      leadStage: "won" as const,
      leadPriority: "normal" as const,
      status: "confirmed" as const,
    };

    if (parsed.patientType === "health-tourism") {
      if (!parsed.country?.trim()) {
        return { ok: false, message: "Sağlık turizmi için ülke zorunludur." };
      }

      const doc = await payload.create({
        collection: "health-tourism-requests",
        data: {
          firstName: parsed.firstName,
          lastName: parsed.lastName,
          phone: parsed.phone,
          email: parsed.email?.trim() || undefined,
          country: parsed.country,
          service: parsed.serviceId,
          preferredDate: parsed.preferredDate || undefined,
          source: "phone",
          ...baseClinical,
        },
        req,
      });

      await auditPanelAction(payload, req, {
        operation: "create",
        detail: `manual-patient-health-tourism:${doc.id}`,
      });

      revalidatePath("/panel/patients");
      revalidatePath("/panel/revenue");
      revalidatePath("/panel/operations");
      revalidatePath("/panel/health-tourism");
      revalidatePath("/panel");

      return { ok: true, message: "Hasta kaydı eklendi.", id: doc.id };
    }

    const doc = await payload.create({
      collection: "appointments",
      data: {
        firstName: parsed.firstName,
        lastName: parsed.lastName,
        phone: parsed.phone,
        email: parsed.email?.trim() || undefined,
        service: parsed.serviceId,
        preferredDate: parsed.preferredDate || new Date().toISOString().slice(0, 10),
        source: parsed.source,
        panelNotes: parsed.clinicalNotes,
        ...baseClinical,
      },
      req,
    });

    await auditPanelAction(payload, req, {
      operation: "create",
      detail: `manual-patient-appointment:${doc.id}`,
    });

    revalidatePath("/panel/patients");
    revalidatePath("/panel/revenue");
    revalidatePath("/panel/operations");
    revalidatePath("/panel/appointments");
    revalidatePath("/panel/booking");
    revalidatePath("/panel");

    return { ok: true, message: "Hasta kaydı eklendi.", id: doc.id };
  } catch (error) {
    return {
      ok: false,
      message: panelActionErrorMessage(error),
    };
  }
}
