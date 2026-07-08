import type { Locale } from "@/i18n/routing";
import { getPublishedProducts, getSettings } from "@/lib/payload";

export async function buildExportContext(locale: Locale): Promise<string> {
  const [settings, products] = await Promise.all([
    getSettings(locale),
    getPublishedProducts(locale),
  ]);

  const lines: string[] = [
    "Load Guard Solutions — inflatable dunnage bag manufacturer & exporter (B2B).",
    "Products: PP woven / kraft paper inflatable dunnage bags for container, truck, rail and vessel void-fill and cargo securing.",
  ];

  if (settings?.contact?.email) lines.push(`Email: ${settings.contact.email}`);
  if (settings?.contact?.phone) lines.push(`Phone: ${settings.contact.phone}`);
  if (settings?.contact?.whatsapp) lines.push(`WhatsApp: ${settings.contact.whatsapp}`);
  if (settings?.contact?.address) lines.push(`Address: ${settings.contact.address}`);

  if (settings?.exportInfo?.productionCapacity) {
    lines.push(`Production capacity: ${settings.exportInfo.productionCapacity}`);
  }
  if (settings?.exportInfo?.moq) {
    lines.push(`MOQ: ${settings.exportInfo.moq}`);
  }
  if (settings?.exportInfo?.leadTime) {
    lines.push(`Lead time: ${settings.exportInfo.leadTime}`);
  }
  if (settings?.exportInfo?.incoterms?.length) {
    lines.push(`Incoterms offered: ${settings.exportInfo.incoterms.join(", ")}`);
  }
  if (settings?.exportInfo?.certifications?.length) {
    lines.push(
      `Certifications: ${settings.exportInfo.certifications.map((c) => c.name).join(", ")}`,
    );
  }

  if (products.docs.length) {
    lines.push("\nProducts:");
    for (const product of products.docs.slice(0, 24)) {
      const modes = Array.isArray(product.mode) ? product.mode.join("/") : product.mode;
      lines.push(
        `- ${product.name}${product.size ? ` (${product.size})` : ""}${modes ? ` — mode: ${modes}` : ""}`,
      );
    }
  }

  lines.push("\nPages: /products, /solutions, /about, /contact, /blog");

  return lines.join("\n");
}
