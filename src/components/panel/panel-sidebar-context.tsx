"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "see-well-panel-sidebar";

export const SIDEBAR_MIN = 220;
export const SIDEBAR_MAX = 420;
export const SIDEBAR_DEFAULT = 256;
export const SIDEBAR_COLLAPSED = 72;

type SidebarState = {
  width: number;
  collapsed: boolean;
  effectiveWidth: number;
  setWidth: (w: number) => void;
  toggleCollapsed: () => void;
  resetWidth: () => void;
};

const SidebarContext = createContext<SidebarState | null>(null);

function readStored(): { width: number; collapsed: boolean } {
  if (typeof window === "undefined") {
    return { width: SIDEBAR_DEFAULT, collapsed: false };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { width: SIDEBAR_DEFAULT, collapsed: false };
    const parsed = JSON.parse(raw) as { width?: number; collapsed?: boolean };
    const width = Math.min(
      SIDEBAR_MAX,
      Math.max(SIDEBAR_MIN, parsed.width ?? SIDEBAR_DEFAULT),
    );
    return { width, collapsed: Boolean(parsed.collapsed) };
  } catch {
    return { width: SIDEBAR_DEFAULT, collapsed: false };
  }
}

export function PanelSidebarProvider({ children }: { children: React.ReactNode }) {
  const [width, setWidthState] = useState(SIDEBAR_DEFAULT);
  const [collapsed, setCollapsed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readStored();
    setWidthState(stored.width);
    setCollapsed(stored.collapsed);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ width, collapsed }));
    document.documentElement.style.setProperty(
      "--panel-sidebar-width",
      `${collapsed ? SIDEBAR_COLLAPSED : width}px`,
    );
  }, [width, collapsed, ready]);

  const setWidth = useCallback((w: number) => {
    setCollapsed(false);
    setWidthState(Math.min(SIDEBAR_MAX, Math.max(SIDEBAR_MIN, w)));
  }, []);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((c) => !c);
  }, []);

  const resetWidth = useCallback(() => {
    setCollapsed(false);
    setWidthState(SIDEBAR_DEFAULT);
  }, []);

  const effectiveWidth = collapsed ? SIDEBAR_COLLAPSED : width;

  const value = useMemo(
    () => ({
      width,
      collapsed,
      effectiveWidth,
      setWidth,
      toggleCollapsed,
      resetWidth,
    }),
    [width, collapsed, effectiveWidth, setWidth, toggleCollapsed, resetWidth],
  );

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

export function usePanelSidebar() {
  const ctx = useContext(SidebarContext);
  if (!ctx) {
    return {
      width: SIDEBAR_DEFAULT,
      collapsed: false,
      effectiveWidth: SIDEBAR_DEFAULT,
      setWidth: () => {},
      toggleCollapsed: () => {},
      resetWidth: () => {},
    };
  }
  return ctx;
}
