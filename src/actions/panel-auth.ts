"use server";

import { isRedirectError } from "next/dist/client/components/redirect-error";
import { redirect } from "next/navigation";
import { logout } from "@payloadcms/next/auth";
import { getPayload } from "payload";
import config from "@/payload.config";
import { canAccessPanel } from "@/lib/panel/auth";
import { resolvePanelSessionSeconds } from "@/lib/panel/session-duration";
import { setPanelAuthCookie } from "@/lib/panel/set-auth-cookie";
import { checkRateLimit } from "@/lib/rate-limit";

export type PanelLoginErrorKey =
  | "missingCredentials"
  | "noPanelAccess"
  | "invalidCredentials"
  | "rateLimited";

export type PanelLoginState = {
  ok: boolean;
  messageKey?: PanelLoginErrorKey;
};

export async function panelLogin(
  _prev: PanelLoginState,
  formData: FormData,
): Promise<PanelLoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const remember = formData.get("remember") === "on";
  const sessionSeconds = resolvePanelSessionSeconds(
    remember,
    formData.get("sessionDuration"),
  );

  if (!email || !password) {
    return { ok: false, messageKey: "missingCredentials" };
  }

  const rate = await checkRateLimit(`panel-login:${email.toLowerCase()}`);
  if (!rate.ok) {
    return { ok: false, messageKey: "rateLimited" };
  }

  try {
    const payload = await getPayload({ config, cron: true });
    const result = await payload.login({
      collection: "users",
      data: { email, password },
    });

    if (!result.user || !canAccessPanel(result.user.role)) {
      await logout({ config, allSessions: true });
      return {
        ok: false,
        messageKey: "noPanelAccess",
      };
    }

    if (result.token) {
      await setPanelAuthCookie(result.token, sessionSeconds);
    }

    redirect("/panel");
  } catch (error) {
    if (isRedirectError(error)) throw error;
    return { ok: false, messageKey: "invalidCredentials" };
  }
}

export async function panelLogout() {
  await logout({ config, allSessions: false });
  redirect("/panel/login");
}
