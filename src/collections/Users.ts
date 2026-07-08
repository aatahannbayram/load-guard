import type { CollectionConfig } from "payload";
import { isAdmin, isAdminField } from "@/access/roles";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";

export const Users: CollectionConfig = {
  slug: "users",
  auth: {
    tokenExpiration: 60 * 60 * 24 * 30,
  },
  labels: COLLECTION_LABELS.users,
  admin: {
    useAsTitle: "name",
    group: CMS_GROUPS.system,
  },
  access: {
    create: isAdmin,
    delete: isAdmin,
    // Users can read/update their own profile; admins manage everyone
    read: ({ req }) => {
      if (!req.user) return false;
      if ((req.user as { role?: string }).role === "admin") return true;
      return { id: { equals: req.user.id } };
    },
    update: ({ req }) => {
      if (!req.user) return false;
      if ((req.user as { role?: string }).role === "admin") return true;
      return { id: { equals: req.user.id } };
    },
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "sales",
      options: [
        { label: "Admin", value: "admin" },
        { label: "Sales", value: "sales" },
      ],
      // Only admins can change roles, prevents privilege escalation
      access: {
        create: isAdminField,
        update: isAdminField,
      },
      saveToJWT: true,
    },
  ],
};
