import type { Access, FieldAccess } from "payload";

export type Role = "admin" | "editor" | "reception" | "doctor";

type UserWithRole = { role?: Role; linkedDoctor?: number | { id: number } | null } | null | undefined;

const roleOf = (user: UserWithRole): Role | undefined =>
  (user as { role?: Role } | null | undefined)?.role;

export function linkedDoctorId(user: UserWithRole): number | null {
  if (!user || roleOf(user) !== "doctor") return null;
  const linked = user.linkedDoctor;
  if (!linked) return null;
  return typeof linked === "number" ? linked : linked.id;
}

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

/** Admin, reception (all) or doctor (own assigned cases only) */
export const isClinicalStaffRead: Access = ({ req }) => {
  const role = roleOf(req.user);
  if (role === "admin" || role === "reception") return true;
  if (role === "doctor") {
    const doctorId = linkedDoctorId(req.user);
    if (!doctorId) return false;
    return { assignedDoctor: { equals: doctorId } };
  }
  return false;
};

export const authenticated: Access = ({ req }) => Boolean(req.user);

export const anyone: Access = () => true;
