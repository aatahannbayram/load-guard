import type {
  CollectionAfterReadHook,
  CollectionBeforeChangeHook,
  CollectionBeforeValidateHook,
} from "payload";
import { ValidationError } from "payload";
import { decryptPiiFields, encryptPiiFields, isEncrypted } from "@/lib/crypto/pii";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validate plaintext email before PII encryption runs in beforeChange. */
export function createPiiEmailValidateHook(): CollectionBeforeValidateHook {
  return ({ data }) => {
    const email = data?.email;
    if (typeof email !== "string") {
      return data;
    }

    const trimmed = email.trim();
    if (!trimmed || isEncrypted(trimmed)) {
      return data;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      throw new ValidationError({
        errors: [{ message: "Invalid email", path: "email" }],
      });
    }

    return data;
  };
}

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
