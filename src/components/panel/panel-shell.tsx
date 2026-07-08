"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, LogOut, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { panelLogout } from "@/actions/panel-auth";
import { PanelNav } from "@/components/panel/panel-nav";
import { PanelLanguageSwitcher } from "@/components/panel/panel-language-switcher";
import { PanelAiAssistant } from "@/components/panel/panel-ai-assistant";
import { PanelResizableSidebar } from "@/components/panel/panel-resizable-sidebar";
import {
  PanelSidebarProvider,
  usePanelSidebar,
} from "@/components/panel/panel-sidebar-context";
import type { AiReportContext } from "@/lib/panel/ai-reports";
import type { PanelNavCounts } from "@/lib/panel/nav-counts";
import type { PanelPermissionKey } from "@/lib/panel/permissions";
import type { User } from "@/payload-types";
import type { Locale } from "@/i18n/routing";
import type { AbstractIntlMessages } from "next-intl";
import { PanelIntlProvider } from "@/components/panel/panel-intl-provider";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

function SidebarBrand({ collapsed }: { collapsed: boolean }) {
  const t = useTranslations("panel.shell");
  if (collapsed) {
    return (
      <div className="flex size-10 items-center justify-center rounded-lg bg-white p-1.5">
        <Image src="/assets/brand/logo-mark.png" alt="Load Guard Solutions" width={28} height={19} className="h-auto w-full" />
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white p-1.5">
        <Image src="/assets/brand/logo-mark.png" alt="Load Guard Solutions" width={26} height={17} className="h-auto w-full" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold uppercase tracking-wide text-panel-muted">
          {t("panel")}
        </p>
        <p className="truncate text-sm font-semibold text-panel-ink">{t("clinicManagement")}</p>
      </div>
    </div>
  );
}

function SidebarFooter({
  user,
  collapsed,
}: {
  user: User;
  collapsed: boolean;
}) {
  const t = useTranslations("panel.shell");
  const tNav = useTranslations("panel.nav");
  if (collapsed) {
    return (
      <form action={panelLogout} className="flex justify-center">
        <button
          type="submit"
          className="cursor-pointer rounded-lg p-2 text-panel-muted hover:bg-panel-50 hover:text-panel-ink"
          aria-label={t("logout")}
          title={t("logout")}
        >
          <LogOut className="size-4" />
        </button>
      </form>
    );
  }

  return (
    <>
      <p className="truncate text-xs text-panel-muted">
        {user.name} · {t(`roles.${user.role}`)}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {user.role === "admin" && (
          <Link
            href="/admin"
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-panel-border px-2.5 py-1.5 text-xs font-medium text-panel-ink hover:bg-panel-50"
          >
            <ExternalLink className="size-3.5" />
            {tNav("cms")}
          </Link>
        )}
        <form action={panelLogout} className="inline">
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-panel-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-panel-700"
          >
            <LogOut className="size-3.5" />
            {t("logout")}
          </button>
        </form>
      </div>
    </>
  );
}

function PanelMobileNav({
  open,
  onClose,
  user,
  navCounts,
  permissions,
  reduced,
}: {
  open: boolean;
  onClose: () => void;
  user: User;
  navCounts: PanelNavCounts;
  permissions: PanelPermissionKey[];
  reduced: boolean;
}) {
  const t = useTranslations("panel.shell");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label={t("closeMenu")}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-[180] cursor-pointer bg-slate-900/50 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
          <motion.aside
            initial={reduced ? false : { x: "-100%" }}
            animate={{ x: 0 }}
            exit={reduced ? undefined : { x: "-100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            className="fixed inset-y-0 left-0 z-[190] flex w-[min(100%,min(100vw,320px))] flex-col border-r border-panel-border bg-panel-surface shadow-panel-lg lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-panel-border px-4 py-4">
              <SidebarBrand collapsed={false} />
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-lg p-2 text-panel-muted hover:bg-panel-50"
                aria-label={t("closeMenu")}
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3" onClick={onClose}>
              <PanelNav role={user.role} permissions={permissions} counts={navCounts} />
            </div>
            <div className="border-t border-panel-border p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <SidebarFooter user={user} collapsed={false} />
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

function PanelShellInner({
  user,
  navCounts,
  permissions,
  aiContext,
  children,
}: {
  user: User;
  navCounts: PanelNavCounts;
  permissions: PanelPermissionKey[];
  aiContext?: AiReportContext;
  children: React.ReactNode;
}) {
  const t = useTranslations("panel.shell");
  const tNav = useTranslations("panel.nav");
  const tLang = useTranslations("languageSwitcher");
  const [navOpen, setNavOpen] = useState(false);
  const { reduced } = usePanelMotion();
  const { collapsed } = usePanelSidebar();

  useBodyScrollLock(navOpen);

  const closeNav = () => setNavOpen(false);

  return (
    <div className="panel-app relative min-h-screen overflow-x-hidden bg-panel-bg text-panel-ink">
      <header className="sticky top-0 z-40 border-b border-panel-border bg-panel-surface/95 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => setNavOpen(true)}
            className="cursor-pointer rounded-xl p-2 text-panel-ink hover:bg-panel-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-panel-500/40"
            aria-label={t("openMenu")}
          >
            <Menu className="size-5" />
          </button>
          <div className="flex min-w-0 flex-1 items-center justify-center gap-2">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white p-1">
              <Image src="/assets/brand/logo-mark.png" alt="Load Guard Solutions" width={24} height={16} className="h-auto w-full" />
            </div>
            <span className="truncate text-sm font-semibold">{t("mobileTitle")}</span>
          </div>
          <form action={panelLogout}>
            <button
              type="submit"
              className="cursor-pointer rounded-xl p-2 text-panel-muted hover:bg-panel-50 hover:text-panel-ink"
              aria-label={t("logout")}
            >
              <LogOut className="size-5" />
            </button>
          </form>
        </div>
      </header>

      <PanelMobileNav
        open={navOpen}
        onClose={closeNav}
        user={user}
        navCounts={navCounts}
        permissions={permissions}
        reduced={reduced}
      />

      <div className="mx-auto flex min-h-[calc(100dvh-57px)] max-w-[100rem] lg:min-h-screen">
        <PanelResizableSidebar
          className="group/aside"
          header={<SidebarBrand collapsed={collapsed} />}
          footer={<SidebarFooter user={user} collapsed={collapsed} />}
        >
          <PanelNav role={user.role} permissions={permissions} counts={navCounts} />
        </PanelResizableSidebar>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="hidden border-b border-panel-border bg-panel-surface/80 px-6 py-4 lg:block">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-panel-muted">
                {t("welcome", { name: user.name })}
              </p>
              <div className="flex items-center gap-2">
                <PanelLanguageSwitcher label={tLang("label")} />
                {user.role === "admin" && (
                  <Link
                    href="/admin"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-panel-border px-3 py-2 text-sm text-panel-ink hover:bg-panel-50"
                  >
                    <ExternalLink className="size-4" />
                    {tNav("cms")}
                  </Link>
                )}
                <form action={panelLogout}>
                  <button
                    type="submit"
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-panel-600 px-3 py-2 text-sm font-medium text-white hover:bg-panel-700",
                    )}
                  >
                    <LogOut className="size-4" />
                    {t("logout")}
                  </button>
                </form>
              </div>
            </div>
          </header>
          <main className="min-w-0 flex-1 overflow-x-hidden px-4 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-8">
            {children}
          </main>
        </div>
      </div>

      {aiContext ? <PanelAiAssistant context={aiContext} /> : null}
    </div>
  );
}

export function PanelShell({
  user,
  navCounts,
  permissions,
  aiContext,
  locale,
  messages,
  children,
}: {
  user: User;
  navCounts: PanelNavCounts;
  permissions: PanelPermissionKey[];
  aiContext?: AiReportContext;
  locale: Locale;
  messages: AbstractIntlMessages;
  children: React.ReactNode;
}) {
  return (
    <PanelIntlProvider locale={locale} messages={messages}>
      <PanelSidebarProvider>
        <PanelShellInner user={user} navCounts={navCounts} permissions={permissions} aiContext={aiContext}>
          {children}
        </PanelShellInner>
      </PanelSidebarProvider>
    </PanelIntlProvider>
  );
}
