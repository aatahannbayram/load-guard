import { getPanelPayloadReq } from "@/lib/panel/auth";
import { resolvePanelLocale } from "@/lib/panel/locale";
import type { Appointment, HealthTourismRequest } from "@/payload-types";

export type PanelNavCounts = {
  appointments: number;
  requests: number;
  pending: number;
  healthTourism: number;
};

export async function getPanelNavCounts(): Promise<PanelNavCounts> {
  const { payload, req } = await getPanelPayloadReq();

  const [appointments, healthTourism] = await Promise.all([
    payload.find({
      collection: "appointments",
      req,
      limit: 0,
      where: { status: { equals: "new" } },
    }),
    payload.find({
      collection: "health-tourism-requests",
      req,
      limit: 0,
      where: { status: { equals: "new" } },
    }),
  ]);

  const pendingAppointments = appointments.totalDocs;
  const pendingHealth = healthTourism.totalDocs;

  const [allAppointments, allHealth] = await Promise.all([
    payload.find({ collection: "appointments", req, limit: 0 }),
    payload.find({ collection: "health-tourism-requests", req, limit: 0 }),
  ]);

  return {
    appointments: allAppointments.totalDocs,
    requests: allAppointments.totalDocs + allHealth.totalDocs,
    pending: pendingAppointments + pendingHealth,
    healthTourism: allHealth.totalDocs,
  };
}

import { getDoctorPortrait } from "@/lib/visual-assets";
import { getMediaUrl } from "@/lib/media";

export type PanelFormOption = {
  id: number;
  label: string;
  slug?: string;
  photoUrl?: string | null;
};

export async function getPanelFormOptions() {
  const { payload, req } = await getPanelPayloadReq();
  const locale = await resolvePanelLocale();

  const [doctors, services] = await Promise.all([
    payload.find({
      collection: "doctors",
      req,
      limit: 100,
      sort: "order",
      depth: 1,
    }),
    payload.find({
      collection: "services",
      req,
      limit: 100,
      where: { _status: { equals: "published" } },
      locale,
      depth: 0,
    }),
  ]);

  return {
    doctors: doctors.docs.map((d) => ({
      id: d.id,
      label: d.name,
      slug: d.slug,
      photoUrl:
        getMediaUrl(d.photo, "thumbnail") ??
        getMediaUrl(d.photo, "card") ??
        getDoctorPortrait(d.slug),
    })),
    services: services.docs.map((s) => ({
      id: s.id,
      label: s.title,
    })),
  };
}

function doctorName(doctor: Appointment["assignedDoctor"]) {
  if (!doctor || typeof doctor === "number") return undefined;
  return doctor.name;
}

export { doctorName };
