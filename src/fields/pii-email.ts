import type { Field } from "payload";

/**
 * Email stored with PII encryption (see createPiiEncryptHook).
 * Must be `text`, not `email`: Payload validates after collection beforeChange,
 * when the value is already encrypted and fails email format checks.
 */
export const piiEmailField: Field = {
  name: "email",
  type: "text",
  admin: {
    description: "Optional. Encrypted at rest (KVKK/GDPR).",
  },
};
