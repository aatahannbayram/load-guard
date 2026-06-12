"use client";

import { useTransition } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { logLeadContact } from "@/actions/panel-requests";
import { defaultWhatsAppMessage, mailtoHref, telHref, whatsAppHref } from "@/lib/panel/contact";
import type { RecentRequest } from "@/lib/panel/dashboard";
import { cn } from "@/lib/utils";

type PanelContactActionsProps = {
  phone: string;
  email?: string | null;
  name: string;
  request?: Pick<RecentRequest, "type" | "collectionId"> | null;
  size?: "sm" | "md";
  className?: string;
  logContact?: boolean;
};

export function PanelContactActions({
  phone,
  email,
  name,
  request,
  size = "md",
  className,
  logContact = true,
}: PanelContactActionsProps) {
  const [pending, startTransition] = useTransition();

  const collection =
    request?.type === "health-tourism" ? "health-tourism-requests" : "appointments";

  const track = (method: "call" | "whatsapp" | "email") => {
    if (!logContact || !request?.collectionId) return;
    startTransition(async () => {
      await logLeadContact({
        collection,
        id: request.collectionId,
        method,
      });
    });
  };

  const btn =
    size === "sm"
      ? "inline-flex cursor-pointer items-center justify-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold"
      : "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold";

  const waMessage = defaultWhatsAppMessage(name.split(" ")[0] ?? name);

  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      <a
        href={telHref(phone)}
        onClick={() => track("call")}
        className={cn(
          btn,
          "bg-panel-600 text-white hover:bg-panel-700",
          pending && "opacity-70",
        )}
      >
        <Phone className="size-3.5" aria-hidden />
        Müşteriyi ara
      </a>
      <a
        href={whatsAppHref(phone, waMessage)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("whatsapp")}
        className={cn(btn, "border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100")}
      >
        <MessageCircle className="size-3.5" aria-hidden />
        WhatsApp
      </a>
      {email ? (
        <a
          href={mailtoHref(email, `See Well | ${name}`)}
          onClick={() => track("email")}
          className={cn(btn, "border border-panel-border bg-white text-panel-ink hover:bg-panel-50")}
        >
          <Mail className="size-3.5" aria-hidden />
          E-posta
        </a>
      ) : null}
    </div>
  );
}
