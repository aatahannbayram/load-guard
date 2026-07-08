import type { User } from "@/payload-types";

/** Panel ekranları — yeni ekran eklemek için buraya kayıt ekleyin. */
export const PANEL_PERMISSION_KEYS = [
  "dashboard",
  "leads",
  "companies",
  "pipeline",
  "activities",
  "settings",
] as const;

export type PanelPermissionKey = (typeof PANEL_PERMISSION_KEYS)[number];

export type PanelPermissionDef = {
  key: PanelPermissionKey;
  href: string;
  labelKey: string;
  /** Rol tabanlı erişim (admin her zaman tüm ekranları görür) */
  staffRoles?: User["role"][];
};

export const PANEL_PERMISSIONS: PanelPermissionDef[] = [
  { key: "dashboard", href: "/panel", labelKey: "dashboard", staffRoles: ["admin", "sales"] },
  { key: "leads", href: "/panel/leads", labelKey: "leads", staffRoles: ["admin", "sales"] },
  {
    key: "companies",
    href: "/panel/companies",
    labelKey: "companies",
    staffRoles: ["admin", "sales"],
  },
  {
    key: "pipeline",
    href: "/panel/pipeline",
    labelKey: "pipeline",
    staffRoles: ["admin", "sales"],
  },
  {
    key: "activities",
    href: "/panel/activities",
    labelKey: "activities",
    staffRoles: ["admin", "sales"],
  },
  { key: "settings", href: "/panel/settings", labelKey: "settings", staffRoles: ["admin"] },
];

const PERMISSION_BY_KEY = Object.fromEntries(
  PANEL_PERMISSIONS.map((p) => [p.key, p]),
) as Record<PanelPermissionKey, PanelPermissionDef>;

export function getPermissionDef(key: PanelPermissionKey): PanelPermissionDef {
  return PERMISSION_BY_KEY[key];
}

export function resolvePanelPermissions(user: User): PanelPermissionKey[] {
  if (user.role === "admin") return PANEL_PERMISSION_KEYS.slice();
  return PANEL_PERMISSIONS.filter((p) => p.staffRoles?.includes(user.role)).map((p) => p.key);
}

export function hasPanelPermission(user: User, key: PanelPermissionKey): boolean {
  if (user.role === "admin") return true;
  return resolvePanelPermissions(user).includes(key);
}

export function permissionForPath(pathname: string): PanelPermissionKey | null {
  for (const def of PANEL_PERMISSIONS) {
    if (def.href === "/panel") continue;
    if (pathname === def.href || pathname.startsWith(`${def.href}/`)) return def.key;
  }
  if (pathname === "/panel") return "dashboard";
  return null;
}

export function getPanelHomePath(): string {
  return "/panel";
}
