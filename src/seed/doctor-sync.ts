import type { Payload } from "payload";

/** Display order on site and panel (lower = first). */
export const DOCTOR_DISPLAY_ORDER: { slug: string; order: number }[] = [
  { slug: "dr-rubin-topi", order: 1 },
  { slug: "duygu-donmez", order: 2 },
  { slug: "op-dr-sefik-can-ipek", order: 3 },
  { slug: "sibel-vatansever", order: 4 },
  { slug: "kristiana-pasho", order: 5 },
];

export async function syncDoctorOrder(payload: Payload) {
  for (const { slug, order } of DOCTOR_DISPLAY_ORDER) {
    const existing = await payload.find({
      collection: "doctors",
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
    });
    if (!existing.docs[0]) {
      console.log(`⊘ Doctor not found: ${slug}`);
      continue;
    }
    await payload.update({
      collection: "doctors",
      id: existing.docs[0].id,
      data: { order },
    });
    console.log(`✓ ${slug} → order ${order}`);
  }
}
