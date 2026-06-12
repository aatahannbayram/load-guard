"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getPanelPayloadReq, requirePanelUser } from "@/lib/panel/auth";
import { readAnalyticsSettings } from "@/lib/analytics/types";

const integrationsSchema = z.object({
  ga4MeasurementId: z.string().max(32).optional(),
  gtmContainerId: z.string().max(32).optional(),
  googleAdsCustomerId: z.string().max(32).optional(),
  metaPixelId: z.string().max(32).optional(),
  searchConsoleProperty: z.string().max(200).optional(),
});

export type AnalyticsIntegrationsState = {
  ok: boolean;
  message?: string;
};

export async function saveAnalyticsIntegrations(
  input: z.infer<typeof integrationsSchema>,
): Promise<AnalyticsIntegrationsState> {
  const user = await requirePanelUser();
  if (user.role !== "admin") {
    return { ok: false, message: "Bu işlem için yönetici yetkisi gerekir." };
  }

  const parsed = integrationsSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: "Geçersiz alan değerleri." };
  }

  const { payload, req } = await getPanelPayloadReq();
  const current = await payload.findGlobal({ slug: "settings", req });
  const existing = readAnalyticsSettings(current);

  const normalize = (value?: string) => value?.trim() || "";

  await payload.updateGlobal({
    slug: "settings",
    req,
    data: {
      analytics: {
        ga4MeasurementId:
          normalize(parsed.data.ga4MeasurementId) || existing.ga4MeasurementId || "",
        gtmContainerId:
          normalize(parsed.data.gtmContainerId) || existing.gtmContainerId || "",
        googleAdsCustomerId:
          normalize(parsed.data.googleAdsCustomerId) || existing.googleAdsCustomerId || "",
        metaPixelId: normalize(parsed.data.metaPixelId) || existing.metaPixelId || "",
        searchConsoleProperty:
          normalize(parsed.data.searchConsoleProperty) ||
          existing.searchConsoleProperty ||
          "",
      },
    },
  });

  revalidatePath("/panel/analytics");
  return { ok: true, message: "Entegrasyon kimlikleri kaydedildi." };
}
