"use server";

import { getPayloadClient } from "@/lib/payload";
import { checkRateLimit } from "@/lib/rate-limit";
import { quoteFormClientSchema, type QuoteFormClientInput } from "@/lib/validation/quote";

export type QuoteActionState = {
  ok: boolean;
  messageKey?: "success" | "error" | "spam" | "rateLimit";
  fieldErrors?: Record<string, string[]>;
};

const spamResponse: QuoteActionState = { ok: true, messageKey: "success" };

export async function submitQuoteRequest(input: unknown): Promise<QuoteActionState> {
  const parsed = quoteFormClientSchema.safeParse(input as QuoteFormClientInput);
  if (!parsed.success) {
    return {
      ok: false,
      messageKey: "error",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const {
    website,
    privacyConsent: _consent,
    name,
    company,
    country,
    email,
    phone,
    productInterest,
    containerVolume,
    message,
  } = parsed.data;

  if (website) return spamResponse;

  const rate = await checkRateLimit("quote");
  if (!rate.ok) return { ok: false, messageKey: "rateLimit" };

  try {
    const payload = await getPayloadClient();

    const companyDoc = await payload.create({
      collection: "companies",
      data: { name: company, country },
    });

    const contactDoc = await payload.create({
      collection: "contacts",
      data: { company: companyDoc.id, name, email, phone },
    });

    const dealDoc = await payload.create({
      collection: "deals",
      data: {
        company: companyDoc.id,
        contact: contactDoc.id,
        title: productInterest ? `${company} — ${productInterest}` : `${company} — quote request`,
        stage: "inquiry",
        source: "web",
      },
    });

    const noteLines = [
      productInterest ? `Product interest: ${productInterest}` : null,
      containerVolume ? `Container volume: ${containerVolume}` : null,
      message ? `Message: ${message}` : null,
    ].filter(Boolean);

    if (noteLines.length > 0) {
      await payload.create({
        collection: "activities",
        data: {
          company: companyDoc.id,
          deal: dealDoc.id,
          type: "note",
          content: noteLines.join("\n"),
        },
      });
    }

    return { ok: true, messageKey: "success" };
  } catch {
    return { ok: false, messageKey: "error" };
  }
}
