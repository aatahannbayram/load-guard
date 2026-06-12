/** Normalize phone for tel: / WhatsApp links */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return digits;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  // Albania default if local number
  if (digits.length <= 10 && !digits.startsWith("0")) return `+355${digits}`;
  if (digits.startsWith("0")) return `+355${digits.slice(1)}`;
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

export function defaultWhatsAppMessage(name: string, clinic = "See Well") {
  return `Merhaba ${name}, ${clinic} kliniğinden arıyorum. Talebiniz hakkında bilgi vermek istiyorum.`;
}
