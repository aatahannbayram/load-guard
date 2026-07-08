import type { CollectionAfterChangeHook } from "payload";
import { Resend } from "resend";

type NotifyOptions = {
  subject: string;
  heading: string;
  buildRows: (doc: Record<string, unknown>) => Array<[string, unknown]>;
};

/**
 * Sends an email notification to the admin when a new record is created.
 * Fails silently (logged) so a mail outage never blocks a public submission.
 */
export const createNotifyHook =
  ({ subject, heading, buildRows }: NotifyOptions): CollectionAfterChangeHook =>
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

    const rows = buildRows(doc as Record<string, unknown>)
      .filter(([, v]) => Boolean(v))
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 12px;color:#5C6B72;">${k}</td><td style="padding:6px 12px;color:#0F2A43;"><strong>${v}</strong></td></tr>`,
      )
      .join("");

    try {
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from: "Load Guard Solutions <onboarding@resend.dev>",
        to,
        subject,
        html: `
          <div style="font-family:Inter,Arial,sans-serif;background:#F4F6F8;padding:32px;">
            <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border-radius:16px;padding:28px;">
              <h2 style="color:#0F2A43;margin:0 0 16px;">${heading}</h2>
              <table style="width:100%;border-collapse:collapse;">${rows}</table>
              <p style="color:#5C6B72;font-size:13px;margin-top:20px;">
                Manage this lead in the Load Guard Solutions admin panel.
              </p>
            </div>
          </div>`,
      });
    } catch (err) {
      req.payload.logger.error({ err }, "Failed to send notification email via Resend");
    }

    return doc;
  };
