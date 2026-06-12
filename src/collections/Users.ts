import type { CollectionConfig } from "payload";
import { isAdmin, isAdminField } from "@/access/roles";
import { CMS_GROUPS } from "@/lib/cms-admin";

export const Users: CollectionConfig = {
  slug: "users",
  auth: {
    tokenExpiration: 60 * 60 * 24 * 30,
  },
  labels: { singular: "Kullanıcı", plural: "Kullanıcılar" },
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
      defaultValue: "editor",
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
        { label: "Reception", value: "reception" },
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
