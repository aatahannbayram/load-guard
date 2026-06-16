"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getPanelPayloadReq, requirePanelUser } from "@/lib/panel/auth";
import {
  PANEL_PERMISSION_KEYS,
  resolveDoctorPermissions,
  type AssignablePanelPermissionKey,
  type PanelPermissionKey,
} from "@/lib/panel/permissions";
import type { Doctor, User } from "@/payload-types";

export type DoctorPanelUser = {
  id: number;
  name: string;
  email: string;
  linkedDoctorId: number | null;
  linkedDoctorName: string | null;
  permissions: PanelPermissionKey[];
};

export type PanelPermissionsActionState = {
  ok: boolean;
  message?: string;
};

const assignableKeys = PANEL_PERMISSION_KEYS.filter(
  (key): key is AssignablePanelPermissionKey => key !== "my-dashboard",
);

const permissionsSchema = z.array(
  z
    .string()
    .refine(
      (value): value is AssignablePanelPermissionKey =>
        assignableKeys.includes(value as AssignablePanelPermissionKey),
      "Geçersiz izin",
    ),
);

export async function getDoctorPanelUsers(): Promise<DoctorPanelUser[]> {
  const admin = await requirePanelUser();
  if (admin.role !== "admin") return [];

  const { payload, req } = await getPanelPayloadReq();
  const result = await payload.find({
    collection: "users",
    req,
    where: { role: { equals: "doctor" } },
    limit: 100,
    depth: 1,
    sort: "name",
    overrideAccess: true,
  });

  return (result.docs as User[]).map((user) => {
    const linked = user.linkedDoctor;
    const linkedDoctorId =
      typeof linked === "number" ? linked : linked ? (linked as Doctor).id : null;
    const linkedDoctorName =
      linked && typeof linked !== "number" ? (linked as Doctor).name : null;

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      linkedDoctorId,
      linkedDoctorName,
      permissions: resolveDoctorPermissions(user),
    };
  });
}

export async function updateDoctorPanelPermissions(
  userId: number,
  permissions: AssignablePanelPermissionKey[],
): Promise<PanelPermissionsActionState> {
  const admin = await requirePanelUser();
  if (admin.role !== "admin") {
    return { ok: false, message: "Yetkisiz işlem." };
  }

  const parsed = permissionsSchema.safeParse(permissions);
  if (!parsed.success) {
    return { ok: false, message: "Geçersiz izin listesi." };
  }

  const { payload, req } = await getPanelPayloadReq();
  const target = await payload.findByID({
    collection: "users",
    id: userId,
    req,
    overrideAccess: true,
  });

  if (!target || (target as User).role !== "doctor") {
    return { ok: false, message: "Doktor kullanıcısı bulunamadı." };
  }

  await payload.update({
    collection: "users",
    id: userId,
    data: {
      panelPermissions: parsed.data,
    },
    req,
    overrideAccess: true,
  });

  revalidatePath("/panel/settings");
  return { ok: true, message: "İzinler güncellendi." };
}
