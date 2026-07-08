import { getPanelPayloadReq } from "@/lib/panel/auth";

export type PanelNavCounts = {
  leads: number;
  followUps: number;
};

export async function getPanelNavCounts(): Promise<PanelNavCounts> {
  const { payload, req } = await getPanelPayloadReq();

  const todayEnd = new Date();
  todayEnd.setHours(23, 59, 59, 999);

  const [leads, followUps] = await Promise.all([
    payload.count({
      collection: "deals",
      req,
      where: { stage: { equals: "inquiry" } },
    }),
    payload.count({
      collection: "activities",
      req,
      where: {
        and: [
          { isDone: { equals: false } },
          { followUpDate: { less_than_equal: todayEnd.toISOString() } },
          { followUpDate: { exists: true } },
        ],
      },
    }),
  ]);

  return {
    leads: leads.totalDocs,
    followUps: followUps.totalDocs,
  };
}
