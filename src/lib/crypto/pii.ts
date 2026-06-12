import { createCipheriv, createDecipheriv, createHash, randomBytes } from "crypto";

const PREFIX = "enc:v1:";

function getKey() {
  const secret = process.env.FORM_ENCRYPTION_KEY || process.env.PAYLOAD_SECRET;
  if (!secret) {
    throw new Error("FORM_ENCRYPTION_KEY or PAYLOAD_SECRET is required for PII encryption.");
  }
  return createHash("sha256").update(secret).digest();
}

export function isEncrypted(value: unknown): value is string {
  return typeof value === "string" && value.startsWith(PREFIX);
}

export function encryptPii(plaintext: string): string {
  if (!plaintext || isEncrypted(plaintext)) return plaintext;

  const key = getKey();
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return `${PREFIX}${iv.toString("base64url")}.${tag.toString("base64url")}.${encrypted.toString("base64url")}`;
}

export function decryptPii(value: string): string {
  if (!isEncrypted(value)) return value;

  const payload = value.slice(PREFIX.length);
  const [ivB64, tagB64, dataB64] = payload.split(".");
  if (!ivB64 || !tagB64 || !dataB64) return value;

  const key = getKey();
  const decipher = createDecipheriv("aes-256-gcm", key, Buffer.from(ivB64, "base64url"));
  decipher.setAuthTag(Buffer.from(tagB64, "base64url"));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(dataB64, "base64url")),
    decipher.final(),
  ]);

  return decrypted.toString("utf8");
}

export function decryptPiiFields<T extends Record<string, unknown>>(
  doc: T,
  fields: readonly string[],
): T {
  const next = { ...doc };
  for (const field of fields) {
    const value = next[field];
    if (typeof value === "string" && isEncrypted(value)) {
      (next as Record<string, unknown>)[field] = decryptPii(value);
    }
  }
  return next;
}

export function encryptPiiFields<T extends Record<string, unknown>>(
  data: T,
  fields: readonly string[],
): T {
  const next = { ...data };
  for (const field of fields) {
    const value = next[field];
    if (typeof value === "string" && value.trim()) {
      (next as Record<string, unknown>)[field] = encryptPii(value);
    }
  }
  return next;
}
