import type { CollectionBeforeChangeHook, CollectionAfterReadHook } from "payload";
import { decryptPiiFields, encryptPiiFields } from "@/lib/crypto/pii";

export const APPOINTMENT_PII_FIELDS = [
  "firstName",
  "lastName",
  "phone",
  "email",
  "message",
] as const;

export const HEALTH_TOURISM_PII_FIELDS = [
  ...APPOINTMENT_PII_FIELDS,
  "country",
] as const;

export function createPiiEncryptHook(
  fields: readonly string[],
): CollectionBeforeChangeHook {
  return ({ data }) => encryptPiiFields(data, fields);
}

export function createPiiDecryptHook(
  fields: readonly string[],
): CollectionAfterReadHook {
  return ({ doc }) => decryptPiiFields(doc, fields);
}
