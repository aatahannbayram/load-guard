import type { CollectionAfterOperationHook } from "payload";

/**
 * GDPR/KVKK audit trail for collections containing patient data.
 * Records who performed which operation, when, and on which documents.
 */
export const createAuditHook =
  (collectionSlug: string): CollectionAfterOperationHook =>
  async ({ operation, req, result }) => {
    // Only log operations that touch patient data
    const logged = ["find", "findByID", "create", "update", "updateByID", "delete", "deleteByID"];
    if (!logged.includes(operation)) return result;

    try {
      const docIds: (string | number)[] = [];
      const r = result as unknown;
      if (r && typeof r === "object") {
        if ("docs" in r && Array.isArray((r as { docs: { id: string | number }[] }).docs)) {
          docIds.push(...(r as { docs: { id: string | number }[] }).docs.map((d) => d.id));
        } else if ("id" in r) {
          docIds.push((r as { id: string | number }).id);
        }
      }

      await req.payload.create({
        collection: "audit-logs",
        data: {
          collectionName: collectionSlug,
          operation,
          user: req.user?.id ?? null,
          userEmail: (req.user as { email?: string } | null)?.email ?? "public",
          documentIds: docIds.map((id) => String(id)).join(", "),
        },
        req,
      });
    } catch (err) {
      req.payload.logger.error({ err }, "Failed to write audit log");
    }

    return result;
  };
