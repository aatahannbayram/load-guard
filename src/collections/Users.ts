import type { CollectionConfig } from "payload";
import { isAdmin, isAdminField } from "@/access/roles";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "name",
    group: "System",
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
      // Only admins can change roles — prevents privilege escalation
      access: {
        create: isAdminField,
        update: isAdminField,
      },
      saveToJWT: true,
    },
  ],
};
