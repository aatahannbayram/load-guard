import type { Where } from "payload";
import type { User } from "@/payload-types";
import { getLinkedDoctorId } from "@/lib/panel/permissions";

export function doctorAssignedWhere(user: User | null | undefined): Where | undefined {
  if (!user || user.role !== "doctor") return undefined;
  const doctorId = getLinkedDoctorId(user);
  if (!doctorId) return { id: { equals: -1 } };
  return { assignedDoctor: { equals: doctorId } };
}

export function isDoctorScopedUser(user: User | null | undefined): boolean {
  return user?.role === "doctor";
}
