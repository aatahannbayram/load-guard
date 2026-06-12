import type { CollectionAfterChangeHook } from "payload";
import { Resend } from "resend";
import { decryptPiiFields } from "@/lib/crypto/pii";

type NotifyOptions = {
  subject: string;
  heading: string;
  piiFields?: readonly string[];
};

/**
 * Sends an email notification to the clinic when a new request is created.
 * Fails silently (logged) so a mail outage never blocks a patient submission.
 */
export const createNotifyHook =
  ({ subject, heading, piiFields = [] }: NotifyOptions): CollectionAfterChangeHook =>
  async ({ doc, operation, req }) => {
    if (operation !== "create") return doc;

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.ADMIN_NOTIFICATION_EMAIL;
    if (!apiKey || !to) {
      req.payload.logger.warn(
        "RESEND_API_KEY / ADMIN_NOTIFICATION_EMAIL not set, skipping notification email.",
      );
      return doc;
    }

    const plain = piiFields.length
      ? decryptPiiFields(doc as Record<string, unknown>, piiFields)
      : doc;

    const rows = [
      ["Name", `${plain.firstName ?? ""} ${plain.lastName ?? ""}`.trim()],
      ["Phone", plain.phone],
      ["Email", plain.email],
      ["Country", plain.country],
      ["Preferred date", plain.preferredDate],
      ["Message", plain.message],
    ]
      .filter(([, v]) => Boolean(v))
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 12px;color:#5C6B68;">${k}</td><td style="padding:6px 12px;color:#15201E;"><strong>${v}</strong></td></tr>`,
      )
      .join("");

    try {
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from: "See Well Website <onboarding@resend.dev>",
        to,
        subject,
        html: `
          <div style="font-family:Inter,Arial,sans-serif;background:#F7F4EE;padding:32px;">
            <div style="max-width:560px;margin:0 auto;background:#FDFCFA;border-radius:16px;padding:28px;">
              <h2 style="color:#0E5B5B;margin:0 0 16px;">${heading}</h2>
              <table style="width:100%;border-collapse:collapse;">${rows}</table>
              <p style="color:#5C6B68;font-size:13px;margin-top:20px;">
                Manage this request in the See Well admin panel.
              </p>
            </div>
          </div>`,
      });
    } catch (err) {
      req.payload.logger.error(
        { err },
        "Failed to send notification email via Resend",
      );
    }

    return doc;
  };
