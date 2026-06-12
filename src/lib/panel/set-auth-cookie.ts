import { cookies } from "next/headers";
import { generatePayloadCookie, getPayload } from "payload";
import config from "@/payload.config";

export async function setPanelAuthCookie(token: string, maxAgeSeconds: number) {
  const payload = await getPayload({ config, cron: true });
  const authConfig = payload.collections.users.config.auth;

  if (!authConfig) {
    throw new Error("Users collection auth config missing.");
  }

  const payloadCookie = generatePayloadCookie({
    collectionAuthConfig: authConfig,
    cookiePrefix: payload.config.cookiePrefix,
    returnCookieAsObject: true,
    token,
  });

  if (!payloadCookie.value) return;

  const cookieStore = await cookies();
  const sameSiteRaw = authConfig.cookies?.sameSite;
  const sameSite =
    typeof sameSiteRaw === "string"
      ? (sameSiteRaw.toLowerCase() as "lax" | "strict" | "none")
      : "lax";

  cookieStore.set(payloadCookie.name, payloadCookie.value, {
    domain: authConfig.cookies?.domain ?? undefined,
    expires: new Date(Date.now() + maxAgeSeconds * 1000),
    httpOnly: true,
    maxAge: maxAgeSeconds,
    path: "/",
    sameSite,
    secure: authConfig.cookies?.secure ?? false,
  });
}
