"use server";

import { revalidatePath } from "next/cache";
import { Resend } from "resend";
import { z } from "zod";
import { getPanelPayloadReq } from "@/lib/panel/auth";
import { DEAL_STAGES, type DealStage } from "@/lib/panel/crm-data";
import { generateQuotePdfBuffer } from "@/lib/quotes/pdf";

export type PanelActionState = {
  ok: boolean;
  message?: string;
};

export async function updateDealStage(dealId: number, stage: DealStage): Promise<PanelActionState> {
  if (!DEAL_STAGES.includes(stage)) return { ok: false, message: "Invalid stage" };
  try {
    const { payload, req } = await getPanelPayloadReq();
    await payload.update({ collection: "deals", id: dealId, data: { stage }, req });
    revalidatePath("/panel");
    revalidatePath("/panel/leads");
    revalidatePath("/panel/pipeline");
    return { ok: true };
  } catch {
    return { ok: false, message: "Failed to update deal" };
  }
}

const activitySchema = z.object({
  companyId: z.coerce.number().optional(),
  dealId: z.coerce.number().optional(),
  type: z.enum(["note", "call", "email", "meeting"]),
  content: z.string().trim().min(1).max(4000),
  followUpDate: z.string().optional(),
});

export async function createActivity(input: unknown): Promise<PanelActionState> {
  const parsed = activitySchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "Invalid activity" };
  try {
    const { payload, req } = await getPanelPayloadReq();
    await payload.create({
      collection: "activities",
      data: {
        company: parsed.data.companyId,
        deal: parsed.data.dealId,
        type: parsed.data.type,
        content: parsed.data.content,
        followUpDate: parsed.data.followUpDate || undefined,
      },
      req,
    });
    revalidatePath("/panel/activities");
    revalidatePath("/panel/companies");
    revalidatePath("/panel");
    return { ok: true };
  } catch {
    return { ok: false, message: "Failed to create activity" };
  }
}

export async function toggleActivityDone(
  activityId: number,
  isDone: boolean,
): Promise<PanelActionState> {
  try {
    const { payload, req } = await getPanelPayloadReq();
    await payload.update({ collection: "activities", id: activityId, data: { isDone }, req });
    revalidatePath("/panel/activities");
    revalidatePath("/panel");
    return { ok: true };
  } catch {
    return { ok: false, message: "Failed to update activity" };
  }
}

const dealSchema = z.object({
  companyId: z.coerce.number(),
  contactId: z.coerce.number().optional(),
  title: z.string().trim().min(1).max(200),
  valueUsd: z.coerce.number().optional(),
  containerCount: z.coerce.number().optional(),
  incoterm: z.enum(["EXW", "FOB", "CFR", "CIF", "DAP", "DDP"]).optional(),
  source: z.enum(["web", "phone", "email", "referral"]).default("phone"),
});

export async function createDeal(input: unknown): Promise<PanelActionState> {
  const parsed = dealSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "Invalid deal" };
  try {
    const { payload, req } = await getPanelPayloadReq();
    await payload.create({
      collection: "deals",
      data: {
        company: parsed.data.companyId,
        contact: parsed.data.contactId,
        title: parsed.data.title,
        stage: "inquiry",
        valueUsd: parsed.data.valueUsd,
        containerCount: parsed.data.containerCount,
        incoterm: parsed.data.incoterm,
        source: parsed.data.source,
      },
      req,
    });
    revalidatePath("/panel/pipeline");
    revalidatePath("/panel/companies");
    revalidatePath("/panel/leads");
    revalidatePath("/panel");
    return { ok: true };
  } catch {
    return { ok: false, message: "Failed to create deal" };
  }
}

const companySchema = z.object({
  name: z.string().trim().min(1).max(200),
  country: z.string().trim().max(100).optional(),
  industry: z.string().trim().max(150).optional(),
  website: z.string().trim().max(300).optional(),
  notes: z.string().trim().max(4000).optional(),
});

export async function createCompany(input: unknown): Promise<PanelActionState> {
  const parsed = companySchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "Invalid company" };
  try {
    const { payload, req } = await getPanelPayloadReq();
    await payload.create({ collection: "companies", data: parsed.data, req });
    revalidatePath("/panel/companies");
    revalidatePath("/panel");
    return { ok: true };
  } catch {
    return { ok: false, message: "Failed to create company" };
  }
}

const contactSchema = z.object({
  companyId: z.coerce.number(),
  name: z.string().trim().min(1).max(150),
  role: z.string().trim().max(150).optional(),
  email: z.union([z.literal(""), z.string().trim().email()]).optional(),
  phone: z.string().trim().max(40).optional(),
});

export async function createContact(input: unknown): Promise<PanelActionState> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "Invalid contact" };
  try {
    const { payload, req } = await getPanelPayloadReq();
    await payload.create({
      collection: "contacts",
      data: {
        company: parsed.data.companyId,
        name: parsed.data.name,
        role: parsed.data.role,
        email: parsed.data.email || undefined,
        phone: parsed.data.phone,
      },
      req,
    });
    revalidatePath("/panel/companies");
    return { ok: true };
  } catch {
    return { ok: false, message: "Failed to create contact" };
  }
}

const sendEmailSchema = z.object({
  contactId: z.coerce.number(),
  companyId: z.coerce.number().optional(),
  subject: z.string().trim().min(1).max(200),
  body: z.string().trim().min(1).max(5000),
});

export async function sendContactEmail(input: unknown): Promise<PanelActionState> {
  const parsed = sendEmailSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "Invalid email" };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, message: "notConfigured" };
  }

  try {
    const { payload, req } = await getPanelPayloadReq();
    const contact = await payload.findByID({ collection: "contacts", id: parsed.data.contactId, req });
    if (!contact?.email) {
      return { ok: false, message: "noEmail" };
    }

    const resend = new Resend(apiKey);
    const senderName =
      req.user && typeof req.user === "object" && "name" in req.user
        ? String((req.user as { name?: string }).name ?? "Load Guard Solutions")
        : "Load Guard Solutions";

    await resend.emails.send({
      from: "Load Guard Solutions <onboarding@resend.dev>",
      to: contact.email,
      subject: parsed.data.subject,
      html: `<div style="font-family:Inter,Arial,sans-serif;white-space:pre-wrap;line-height:1.6;color:#121212;">${parsed.data.body
        .split("\n")
        .join("<br/>")}</div><p style="margin-top:24px;color:#6b6b6b;font-size:12px;">${senderName} · Load Guard Solutions</p>`,
    });

    await payload.create({
      collection: "activities",
      data: {
        company: parsed.data.companyId,
        type: "email",
        content: `To: ${contact.name} <${contact.email}>\nSubject: ${parsed.data.subject}\n\n${parsed.data.body}`,
      },
      req,
    });

    revalidatePath("/panel/companies");
    revalidatePath("/panel/activities");
    revalidatePath("/panel");
    return { ok: true };
  } catch {
    return { ok: false, message: "Failed to send email" };
  }
}

export type QuoteActionState = PanelActionState & { quoteNo?: string };

const quoteSchema = z.object({
  dealId: z.coerce.number(),
  amount: z.coerce.number().optional(),
  currency: z.enum(["usd", "eur", "try"]).default("usd"),
  validUntil: z.string().optional(),
});

export async function createQuote(input: unknown): Promise<QuoteActionState> {
  const parsed = quoteSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "Invalid quote" };
  try {
    const { payload, req } = await getPanelPayloadReq();
    const quote = await payload.create({
      collection: "quotes",
      data: {
        deal: parsed.data.dealId,
        amount: parsed.data.amount,
        currency: parsed.data.currency,
        validUntil: parsed.data.validUntil || undefined,
        status: "draft",
      },
      req,
    });
    revalidatePath("/panel/companies");
    revalidatePath("/panel/pipeline");
    revalidatePath("/panel");
    return { ok: true, quoteNo: quote.quoteNo ?? undefined };
  } catch {
    return { ok: false, message: "Failed to create quote" };
  }
}

export async function generateQuotePdf(quoteId: number): Promise<PanelActionState> {
  try {
    const { payload, req } = await getPanelPayloadReq();
    const quote = await payload.findByID({
      collection: "quotes",
      id: quoteId,
      depth: 2,
      req,
    });
    if (!quote) return { ok: false, message: "Quote not found" };

    const pdfBuffer = await generateQuotePdfBuffer(quote);
    const filename = `quote-${quote.quoteNo ?? quote.id}.pdf`;

    const document = await payload.create({
      collection: "documents",
      data: { title: `Quote ${quote.quoteNo ?? quote.id}` },
      file: {
        data: pdfBuffer,
        mimetype: "application/pdf",
        name: filename,
        size: pdfBuffer.length,
      },
      req,
    });

    await payload.update({
      collection: "quotes",
      id: quoteId,
      data: { pdfFile: document.id },
      req,
    });

    revalidatePath("/panel/companies");
    revalidatePath("/panel");
    return { ok: true };
  } catch (err) {
    console.error("Failed to generate quote PDF", err);
    return { ok: false, message: "Failed to generate PDF" };
  }
}
