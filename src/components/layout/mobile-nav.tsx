"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Menu, Phone, X } from "lucide-react";
import { mainNavItems } from "@/config/navigation";
import { LanguageSwitcher } from "./language-switcher";
import { PillButtonLink } from "@/components/ui/pill-button-link";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";

export function MobileNav() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useBodyScrollLock(open);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  const overlay =
    open && mounted
      ? createPortal(
          <div className="xl:hidden" role="presentation">
            <button
              type="button"
              className="fixed inset-0 z-[100] cursor-default bg-ink-950/60 backdrop-blur-sm"
              aria-label={t("closeMenu")}
              onClick={close}
            />
            <aside
              role="dialog"
              aria-modal="true"
              aria-label={t("mobileMenu")}
              className="fixed inset-y-0 right-0 z-[110] flex w-full max-w-[min(100vw,22rem)] flex-col border-l border-cream-300 bg-cream-50 shadow-lift"
            >
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-cream-300/80 px-5 py-4">
                <Link href="/" className="shrink-0" onClick={close}>
                  <Image
                    src="/assets/logo.png"
                    alt="See Well Eye Clinic"
                    width={140}
                    height={40}
                    className="h-9 w-auto"
                  />
                </Link>
                <button
                  type="button"
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-cream-300 bg-white text-ink-700"
                  aria-label={t("closeMenu")}
                  onClick={close}
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-cream-300/60 px-5 py-3">
                <LanguageSwitcher />
                <a
                  href="tel:+35542337777"
                  className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-ink-700 hover:bg-cream-200"
                >
                  <Phone className="size-4 shrink-0" aria-hidden />
                  <span className="tabular-nums">+355 42 337777</span>
                </a>
              </div>

              <nav
                className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto overscroll-contain px-3 py-4"
                aria-label={t("mobileMenu")}
              >
                {mainNavItems.map((item) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    className="rounded-xl px-3 py-3 text-base font-medium text-ink-900 transition-colors hover:bg-primary-50 hover:text-primary-700 active:bg-primary-100"
                    onClick={close}
                  >
                    {t(item.key)}
                  </Link>
                ))}
              </nav>

              <div className="shrink-0 space-y-3 border-t border-cream-300/80 bg-cream-50/95 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <PillButtonLink
                  href="/contact"
                  size="sm"
                  magnetic={false}
                  className="w-full justify-center"
                  onClick={close}
                >
                  {tCommon("bookShort")}
                </PillButtonLink>
              </div>
            </aside>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        type="button"
        className="inline-flex size-10 items-center justify-center rounded-xl border border-cream-300 bg-cream-50 text-ink-700 xl:hidden"
        aria-expanded={open}
        aria-label={open ? t("closeMenu") : t("openMenu")}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      {overlay}
    </>
  );
}
