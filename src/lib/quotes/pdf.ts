import path from "node:path";
import PDFDocument from "pdfkit";
import type { Company, Contact, Deal, Quote } from "@/payload-types";

const GOLD = "#febc05";
const INK = "#121212";
const MUTED = "#6b6b6b";

function companyOf(deal: Deal): Company | null {
  return deal.company && typeof deal.company !== "number" ? deal.company : null;
}

function contactOf(deal: Deal): Contact | null {
  return deal.contact && typeof deal.contact !== "number" ? deal.contact : null;
}

function formatMoney(amount: number | null | undefined, currency: string | null | undefined) {
  if (amount == null) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: (currency ?? "usd").toUpperCase(),
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(value: string | null | undefined) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export async function generateQuotePdfBuffer(quote: Quote): Promise<Buffer> {
  const deal = typeof quote.deal === "number" ? null : quote.deal;
  const company = deal ? companyOf(deal) : null;
  const contact = deal ? contactOf(deal) : null;

  const doc = new PDFDocument({ size: "A4", margin: 56 });
  const chunks: Buffer[] = [];
  doc.on("data", (chunk) => chunks.push(chunk));
  const done = new Promise<Buffer>((resolve) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
  });

  const logoPath = path.join(process.cwd(), "public/assets/brand/logo-mark.png");
  try {
    doc.image(logoPath, 56, 48, { width: 40 });
  } catch {
    // logo missing — skip silently, don't fail PDF generation over an asset
  }

  doc
    .fillColor(INK)
    .fontSize(18)
    .font("Helvetica-Bold")
    .text("LOAD GUARD SOLUTIONS", 108, 52);
  doc
    .fillColor(MUTED)
    .fontSize(9)
    .font("Helvetica")
    .text("Inflatable Dunnage Bags — Manufacturer & Exporter", 108, 74);

  doc.moveTo(56, 110).lineTo(539, 110).strokeColor(GOLD).lineWidth(2).stroke();

  doc
    .fillColor(INK)
    .fontSize(22)
    .font("Helvetica-Bold")
    .text("QUOTATION", 56, 130);

  doc
    .fontSize(10)
    .font("Helvetica")
    .fillColor(MUTED)
    .text(`Quote No: ${quote.quoteNo ?? "—"}`, 56, 160)
    .text(`Date: ${formatDate(quote.createdAt)}`, 56, 175)
    .text(`Valid until: ${formatDate(quote.validUntil)}`, 56, 190);

  const rightColX = 340;
  doc
    .fontSize(10)
    .font("Helvetica-Bold")
    .fillColor(INK)
    .text("Prepared for", rightColX, 160);
  doc
    .font("Helvetica")
    .fillColor(MUTED)
    .text(company?.name ?? "—", rightColX, 175)
    .text(company?.country ?? "", rightColX, 190)
    .text(contact ? `Attn: ${contact.name}` : "", rightColX, 205);

  let y = 240;
  doc.rect(56, y, 483, 26).fill("#f4f4f2");
  doc
    .fillColor(INK)
    .font("Helvetica-Bold")
    .fontSize(10)
    .text("Description", 66, y + 8)
    .text("Containers", 300, y + 8)
    .text("Incoterm", 390, y + 8)
    .text("Amount", 470, y + 8);

  y += 26;
  const rowHeight = 28;
  doc.rect(56, y, 483, rowHeight).strokeColor("#e2e2e0").lineWidth(1).stroke();
  doc
    .font("Helvetica")
    .fillColor(INK)
    .fontSize(10)
    .text(deal?.title ?? "Dunnage bag order", 66, y + 9, { width: 220 })
    .text(deal?.containerCount != null ? String(deal.containerCount) : "—", 300, y + 9)
    .text(deal?.incoterm ?? "—", 390, y + 9)
    .text(formatMoney(quote.amount, quote.currency), 460, y + 9, { width: 79, align: "right" });

  y += rowHeight + 20;
  doc
    .font("Helvetica-Bold")
    .fontSize(12)
    .fillColor(INK)
    .text("Total", 390, y)
    .text(formatMoney(quote.amount, quote.currency), 460, y, { width: 79, align: "right" });

  y += 60;
  doc
    .font("Helvetica-Bold")
    .fontSize(10)
    .fillColor(INK)
    .text("Terms", 56, y);
  doc
    .font("Helvetica")
    .fontSize(9)
    .fillColor(MUTED)
    .text(
      "This quotation is valid until the date stated above. Final pricing, lead time, and " +
        "incoterm are subject to written confirmation. Contact our sales team to proceed with " +
        "this order.",
      56,
      y + 16,
      { width: 483 },
    );

  doc
    .fontSize(8)
    .fillColor(MUTED)
    .text("Load Guard Solutions — this document was generated automatically.", 56, 760, {
      width: 483,
      align: "center",
    });

  doc.end();
  return done;
}
