import type { Access, FieldAccess } from "payload";

export type Role = "admin" | "editor" | "reception";

type UserWithRole = { role?: Role } | null | undefined;

const roleOf = (user: UserWithRole): Role | undefined =>
  (user as { role?: Role } | null | undefined)?.role;

export const isAdmin: Access = ({ req }) => roleOf(req.user) === "admin";

export const isAdminField: FieldAccess = ({ req }) =>
  roleOf(req.user) === "admin";

export const isAdminOrEditor: Access = ({ req }) => {
  const role = roleOf(req.user);
  return role === "admin" || role === "editor";
};

/** Reception + admin: patient-facing operational data */
export const isAdminOrReception: Access = ({ req }) => {
  const role = roleOf(req.user);
  return role === "admin" || role === "reception";
};

export const authenticated: Access = ({ req }) => Boolean(req.user);

export const anyone: Access = () => true;
