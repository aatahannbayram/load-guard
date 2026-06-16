import type { CollectionConfig } from "payload";
import { isAdmin, isAdminField } from "@/access/roles";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";
import { PANEL_PERMISSION_KEYS } from "@/lib/panel/permissions";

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
      defaultValue: "editor",
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
        { label: "Reception", value: "reception" },
        { label: "Doctor", value: "doctor" },
      ],
      // Only admins can change roles, prevents privilege escalation
      access: {
        create: isAdminField,
        update: isAdminField,
      },
      saveToJWT: true,
    },
    {
      name: "linkedDoctor",
      type: "relationship",
      relationTo: "doctors",
      admin: {
        condition: (data) => data?.role === "doctor",
        description: "Doktor panel hesabının bağlı olduğu profil.",
      },
      validate: (value: unknown, { siblingData }: { siblingData?: { role?: string } }) => {
        if (siblingData?.role === "doctor" && !value) {
          return "Doktor rolü için profil bağlantısı zorunludur.";
        }
        return true;
      },
      saveToJWT: true,
    },
    {
      name: "panelPermissions",
      type: "select",
      hasMany: true,
      options: PANEL_PERMISSION_KEYS.filter((key) => key !== "my-dashboard").map((key) => ({
        label: key,
        value: key,
      })),
      admin: {
        condition: (data) => data?.role === "doctor",
        description:
          "Panel ekran izinleri. Boş bırakılırsa varsayılan izinler uygulanır. Yeni ekranlar src/lib/panel/permissions.ts dosyasından eklenir.",
      },
      access: {
        create: isAdminField,
        update: isAdminField,
      },
      saveToJWT: true,
    },
  ],
};
