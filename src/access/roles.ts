import type { Access, FieldAccess } from "payload";

export type Role = "admin" | "sales";

type UserWithRole = { role?: Role } | null | undefined;

const roleOf = (user: UserWithRole): Role | undefined =>
  (user as { role?: Role } | null | undefined)?.role;

export const isAdmin: Access = ({ req }) => roleOf(req.user) === "admin";

export const isAdminField: FieldAccess = ({ req }) => roleOf(req.user) === "admin";

/** Any logged-in staff member (admin or sales) — used for CRM collections. */
export const isStaff: Access = ({ req }) => {
  const role = roleOf(req.user);
  return role === "admin" || role === "sales";
};

export const authenticated: Access = ({ req }) => Boolean(req.user);

export const anyone: Access = () => true;
