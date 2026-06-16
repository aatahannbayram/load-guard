import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createLocalReq, executeAuthStrategies, getPayload } from "payload";
import config from "@/payload.config";
import type { Role } from "@/access/roles";
import type { User } from "@/payload-types";
import {
  getPanelHomePath,
  hasPanelPermission,
  type PanelPermissionKey,
} from "@/lib/panel/permissions";

const PANEL_ROLES: Role[] = ["admin", "reception", "editor", "doctor"];
const PANEL_AI_ROLES: Role[] = ["admin", "editor"];

async function getAuthenticatedUser(): Promise<User | null> {
  const payload = await getPayload({ config });
  const headersList = await headers();
  const { user } = await executeAuthStrategies({
    headers: headersList,
    payload,
  });
  return user ? (user as User) : null;
}

export async function getPanelUser(): Promise<User | null> {
  const panelUser = await getAuthenticatedUser();
  if (!panelUser) return null;
  if (!PANEL_ROLES.includes(panelUser.role)) return null;
  return panelUser;
}

export async function getPanelAiUser(): Promise<User | null> {
  const user = await getAuthenticatedUser();
  if (!user) return null;
  if (!PANEL_AI_ROLES.includes(user.role)) return null;
  return user;
}

export async function requirePanelAiUser(): Promise<User> {
  const user = await getPanelAiUser();
  if (user) return user;

  const authed = await getAuthenticatedUser();
  if (authed) redirect("/panel");

  redirect("/panel/login");
}

export async function requirePanelUser(): Promise<User> {
  const user = await getPanelUser();
  if (!user) redirect("/panel/login");
  return user;
}

export async function requirePanelPermission(permission: PanelPermissionKey): Promise<User> {
  const user = await requirePanelUser();
  if (!hasPanelPermission(user, permission)) {
    redirect(getPanelHomePath(user));
  }
  return user;
}

export async function getPanelPayloadReq() {
  const payload = await getPayload({ config });
  const headersList = await headers();
  const { user, responseHeaders } = await executeAuthStrategies({
    headers: headersList,
    payload,
  });

  const req = await createLocalReq(
    {
      req: {
        user: user ?? undefined,
        headers: headersList,
        responseHeaders,
      },
    },
    payload,
  );

  if (user && !canAccessPanel((user as User).role)) {
    throw new Error("Panel access denied");
  }

  return { payload, req, user: user as User | null };
}

export function canAccessPanel(role: User["role"]) {
  return PANEL_ROLES.includes(role);
}

export { getPanelHomePath, hasPanelPermission } from "@/lib/panel/permissions";
