import type { PayloadRequest, Where } from "payload";
import { getPanelPayloadReq } from "@/lib/panel/auth";
import type { Activity, Company, Contact, Deal, Quote } from "@/payload-types";

async function findAllDocs<T>(
  payload: Awaited<ReturnType<typeof getPanelPayloadReq>>["payload"],
  req: PayloadRequest,
  collection: "companies" | "contacts" | "deals" | "activities" | "quotes",
  where?: Where,
  depth = 1,
) {
  const docs: T[] = [];
  let page = 1;
  let hasNextPage = true;

  while (hasNextPage) {
    const result = await payload.find({
      collection,
      req,
      ...(where ? { where } : {}),
      limit: 100,
      page,
      depth,
      sort: "-createdAt",
    });
    docs.push(...(result.docs as T[]));
    hasNextPage = result.hasNextPage;
    page += 1;
  }

  return docs;
}

export async function getAllDeals(where?: Where): Promise<Deal[]> {
  const { payload, req } = await getPanelPayloadReq();
  return findAllDocs<Deal>(payload, req, "deals", where);
}

export async function getAllCompanies(where?: Where): Promise<Company[]> {
  const { payload, req } = await getPanelPayloadReq();
  return findAllDocs<Company>(payload, req, "companies", where, 0);
}

export async function getAllContacts(where?: Where): Promise<Contact[]> {
  const { payload, req } = await getPanelPayloadReq();
  return findAllDocs<Contact>(payload, req, "contacts", where);
}

export async function getAllActivities(where?: Where): Promise<Activity[]> {
  const { payload, req } = await getPanelPayloadReq();
  return findAllDocs<Activity>(payload, req, "activities", where);
}

export async function getAllQuotes(where?: Where): Promise<Quote[]> {
  const { payload, req } = await getPanelPayloadReq();
  return findAllDocs<Quote>(payload, req, "quotes", where);
}

export function companyName(company: Deal["company"]): string {
  if (!company || typeof company === "number") return "—";
  return company.name;
}

export function contactName(contact: Deal["contact"]): string | undefined {
  if (!contact || typeof contact === "number") return undefined;
  return contact.name;
}

export { DEAL_STAGES, type DealStage } from "@/lib/panel/deal-stages";
