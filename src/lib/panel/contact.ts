/** Normalize phone for tel: / WhatsApp links */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return digits;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  return `+${digits}`;
}

export function telHref(phone: string) {
  return `tel:${normalizePhone(phone)}`;
}

export function whatsAppHref(phone: string, message?: string) {
  const num = normalizePhone(phone).replace("+", "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${num}${text}`;
}

export function mailtoHref(email: string, subject?: string) {
  const q = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${email}${q}`;
}

export function defaultWhatsAppMessage(name: string, company = "Load Guard Solutions") {
  return `Hello ${name}, this is ${company}. I wanted to follow up on your inquiry.`;
}
