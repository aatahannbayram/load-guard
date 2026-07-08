import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isStaff } from "@/access/roles";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";

export const Documents: CollectionConfig = {
  slug: "documents",
  labels: COLLECTION_LABELS.documents,
  admin: {
    useAsTitle: "title",
    group: CMS_GROUPS.content,
  },
  access: {
    read: anyone,
    create: isStaff,
    update: isStaff,
    delete: isAdmin,
  },
  upload: {
    staticDir: "documents",
    mimeTypes: ["application/pdf"],
  },
  fields: [{ name: "title", type: "text", required: true }],
};
