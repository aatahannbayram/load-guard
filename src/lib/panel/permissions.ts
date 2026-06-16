import type { User } from "@/payload-types";

/** Panel ekranları — yeni ekran eklemek için buraya kayıt ekleyin. */
export const PANEL_PERMISSION_KEYS = [
  "my-dashboard",
  "appointments",
  "operations",
  "patients",
  "requests",
  "health-tourism",
  "leads",
  "booking",
  "revenue",
] as const;

export type PanelPermissionKey = (typeof PANEL_PERMISSION_KEYS)[number];

export type AssignablePanelPermissionKey = Exclude<PanelPermissionKey, "my-dashboard">;

export type PanelPermissionDef = {
  key: PanelPermissionKey;
  href: string;
  labelKey: string;
  /** Doktor için veri yalnızca kendi vakalarına filtrelenir */
  ownScope: boolean;
  /** Yeni doktor hesabına varsayılan olarak verilir */
  defaultForDoctor: boolean;
  /** Resepsiyon / yönetici rolü (rol tabanlı erişim) */
  staffRoles?: User["role"][];
};

export const PANEL_PERMISSIONS: PanelPermissionDef[] = [
  {
    key: "my-dashboard",
    href: "/panel/me",
    labelKey: "myDashboard",
    ownScope: true,
    defaultForDoctor: true,
  },
  {
    key: "appointments",
    href: "/panel/appointments",
    labelKey: "appointments",
    ownScope: true,
    defaultForDoctor: true,
    staffRoles: ["admin", "reception"],
  },
  {
    key: "operations",
    href: "/panel/operations",
    labelKey: "operations",
    ownScope: true,
    defaultForDoctor: true,
    staffRoles: ["admin", "reception"],
  },
  {
    key: "patients",
    href: "/panel/patients",
    labelKey: "patients",
    ownScope: true,
    defaultForDoctor: true,
    staffRoles: ["admin", "reception"],
  },
  {
    key: "requests",
    href: "/panel/requests",
    labelKey: "requests",
    ownScope: true,
    defaultForDoctor: false,
    staffRoles: ["admin", "reception"],
  },
  {
    key: "health-tourism",
    href: "/panel/health-tourism",
    labelKey: "healthTourism",
    ownScope: true,
    defaultForDoctor: false,
    staffRoles: ["admin", "reception"],
  },
  {
    key: "leads",
    href: "/panel/leads",
    labelKey: "leads",
    ownScope: false,
    defaultForDoctor: false,
    staffRoles: ["admin", "reception"],
  },
  {
    key: "booking",
    href: "/panel/booking",
    labelKey: "booking",
    ownScope: false,
    defaultForDoctor: false,
    staffRoles: ["admin", "reception"],
  },
  {
    key: "revenue",
    href: "/panel/revenue",
    labelKey: "revenue",
    ownScope: true,
    defaultForDoctor: false,
    staffRoles: ["admin", "reception"],
  },
];

export const DEFAULT_DOCTOR_PERMISSIONS: PanelPermissionKey[] = PANEL_PERMISSIONS.filter(
  (p) => p.defaultForDoctor,
).map((p) => p.key);

const PERMISSION_BY_KEY = Object.fromEntries(
  PANEL_PERMISSIONS.map((p) => [p.key, p]),
) as Record<PanelPermissionKey, PanelPermissionDef>;

export function getPermissionDef(key: PanelPermissionKey): PanelPermissionDef {
  return PERMISSION_BY_KEY[key];
}

export function getLinkedDoctorId(user: User | null | undefined): number | null {
  if (!user || user.role !== "doctor") return null;
  const linked = user.linkedDoctor;
  if (!linked) return null;
  return typeof linked === "number" ? linked : linked.id;
}

export function resolveDoctorPermissions(user: User): PanelPermissionKey[] {
  const custom = (user.panelPermissions ?? []) as PanelPermissionKey[];
  const validCustom = custom.filter((key) => PANEL_PERMISSION_KEYS.includes(key));
  const base = validCustom.length > 0 ? validCustom : DEFAULT_DOCTOR_PERMISSIONS;
  return Array.from(new Set<PanelPermissionKey>(["my-dashboard", ...base]));
}

export function resolveStaffPermissions(role: User["role"]): PanelPermissionKey[] {
  if (role === "admin") return PANEL_PERMISSION_KEYS.slice();
  return PANEL_PERMISSIONS.filter((p) => p.staffRoles?.includes(role)).map((p) => p.key);
}

export function resolvePanelPermissions(user: User): PanelPermissionKey[] {
  if (user.role === "doctor") return resolveDoctorPermissions(user);
  if (user.role === "admin" || user.role === "reception") {
    return resolveStaffPermissions(user.role);
  }
  return [];
}

export function hasPanelPermission(user: User, key: PanelPermissionKey): boolean {
  if (user.role === "admin") return true;
  if (user.role === "editor") return false;
  if (user.role === "reception" || user.role === "doctor") {
    return resolvePanelPermissions(user).includes(key);
  }
  return false;
}

export function permissionForPath(pathname: string): PanelPermissionKey | null {
  if (pathname === "/panel/me" || pathname.startsWith("/panel/me/")) return "my-dashboard";
  for (const def of PANEL_PERMISSIONS) {
    if (def.href === "/panel") continue;
    if (pathname === def.href || pathname.startsWith(`${def.href}/`)) return def.key;
  }
  if (pathname === "/panel") return null;
  return null;
}

export function getPanelHomePath(user: User): string {
  if (user.role === "doctor") return "/panel/me";
  if (user.role === "editor") return "/panel/doctors";
  return "/panel";
}

export function panelPermissionOptions() {
  return PANEL_PERMISSIONS.filter((p) => p.key !== "my-dashboard").map((p) => ({
    label: p.labelKey,
    value: p.key,
  }));
}
