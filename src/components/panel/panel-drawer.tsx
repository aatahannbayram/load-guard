"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, Minimize2, X } from "lucide-react";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

type PanelDrawerProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  allowFullscreen?: boolean;
};

export function PanelDrawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  className,
  allowFullscreen = false,
}: PanelDrawerProps) {
  const { reduced } = usePanelMotion();
  const [mounted, setMounted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) setFullscreen(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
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
            aria-label="Paneli kapat"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] cursor-pointer bg-slate-900/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="panel-drawer-title"
            initial={reduced ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduced ? undefined : { x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            className={cn(
              "fixed z-[210] flex flex-col bg-panel-surface shadow-panel-lg",
              fullscreen
                ? "inset-0 w-full max-w-none border-0"
                : "inset-y-0 right-0 w-full max-w-full border-l border-panel-border sm:max-w-md lg:max-w-[30rem]",
              className,
            )}
          >
            <header className="shrink-0 border-b border-panel-border bg-gradient-to-r from-panel-50 to-panel-surface px-4 py-4 sm:px-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2
                    id="panel-drawer-title"
                    className="truncate text-base font-semibold text-panel-ink sm:text-lg"
                  >
                    {title}
                  </h2>
                  {subtitle ? (
                    <p className="mt-0.5 text-xs text-panel-muted sm:text-sm">{subtitle}</p>
                  ) : null}
                </div>
                <div className="flex shrink-0 items-center gap-0.5">
                  {allowFullscreen ? (
                    <button
                      type="button"
                      onClick={() => setFullscreen((value) => !value)}
                      className="cursor-pointer rounded-lg p-2 text-panel-muted transition-colors hover:bg-panel-100 hover:text-panel-ink"
                      aria-label={fullscreen ? "Tam ekrandan çık" : "Tam ekran"}
                      title={fullscreen ? "Tam ekrandan çık" : "Tam ekran"}
                    >
                      {fullscreen ? (
                        <Minimize2 className="size-5" aria-hidden />
                      ) : (
                        <Maximize2 className="size-5" aria-hidden />
                      )}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer rounded-lg p-2 text-panel-muted transition-colors hover:bg-panel-100 hover:text-panel-ink"
                    aria-label="Kapat"
                  >
                    <X className="size-5" />
                  </button>
                </div>
              </div>
            </header>
            <div
              className={cn(
                "panel-drawer-body min-h-0 flex-1 overflow-y-auto overscroll-contain bg-panel-surface px-4 py-4 sm:px-5",
                fullscreen && "mx-auto w-full max-w-5xl",
              )}
            >
              {children}
            </div>
            {footer ? (
              <footer
                className={cn(
                  "shrink-0 border-t border-panel-border bg-panel-50 px-4 py-4 sm:px-5",
                  fullscreen && "mx-auto w-full max-w-5xl",
                )}
              >
                {footer}
              </footer>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
