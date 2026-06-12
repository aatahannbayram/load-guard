"use client";

import { useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, GripVertical } from "lucide-react";
import {
  SIDEBAR_COLLAPSED,
  SIDEBAR_MAX,
  SIDEBAR_MIN,
  usePanelSidebar,
} from "@/components/panel/panel-sidebar-context";
import { cn } from "@/lib/utils";

type PanelResizableSidebarProps = {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function PanelResizableSidebar({
  header,
  footer,
  children,
  className,
}: PanelResizableSidebarProps) {
  const { width, collapsed, effectiveWidth, setWidth, toggleCollapsed, resetWidth } =
    usePanelSidebar();
  const dragging = useRef(false);

  const onResizeStart = useCallback(
    (e: React.MouseEvent) => {
      if (collapsed) return;
      e.preventDefault();
      dragging.current = true;
      const startX = e.clientX;
      const startWidth = width;

      const onMove = (ev: MouseEvent) => {
        if (!dragging.current) return;
        setWidth(startWidth + (ev.clientX - startX));
      };

      const onUp = () => {
        dragging.current = false;
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
      };

      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    },
    [collapsed, setWidth, width],
  );

  return (
    <aside
      className={cn(
        "group/aside relative hidden shrink-0 flex-col border-r border-panel-border bg-panel-surface lg:flex",
        className,
      )}
      style={{ width: effectiveWidth }}
    >
      <div className={cn("border-b border-panel-border", collapsed ? "px-2 py-4" : "px-4 py-5")}>
        <div className="flex items-center justify-between gap-2">
          <div className={cn("min-w-0 flex-1", collapsed && "flex justify-center")}>
            {header}
          </div>
          <button
            type="button"
            onClick={toggleCollapsed}
            className="cursor-pointer shrink-0 rounded-lg p-1.5 text-panel-muted hover:bg-panel-50 hover:text-panel-ink"
            aria-label={collapsed ? "Kenar çubuğunu genişlet" : "Kenar çubuğunu daralt"}
            title={collapsed ? "Genişlet" : "Daralt"}
          >
            {collapsed ? (
              <ChevronRight className="size-4" />
            ) : (
              <ChevronLeft className="size-4" />
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto overflow-x-hidden p-2">{children}</div>

      <div className={cn("border-t border-panel-border", collapsed ? "p-2" : "p-4")}>
        {footer}
      </div>

      {!collapsed ? (
        <button
          type="button"
          aria-label="Kenar çubuğu genişliğini ayarla"
          title="Sürükleyerek genişlik ayarla · çift tıkla sıfırla"
          onMouseDown={onResizeStart}
          onDoubleClick={resetWidth}
          className="absolute inset-y-0 -right-1 z-10 flex w-2 cursor-col-resize items-center justify-center border-0 bg-transparent p-0 hover:bg-panel-500/10"
        >
          <GripVertical className="size-3 text-panel-400 opacity-0 transition-opacity group-hover/aside:opacity-100 hover:opacity-100" />
        </button>
      ) : null}
    </aside>
  );
}

export { SIDEBAR_COLLAPSED, SIDEBAR_MIN, SIDEBAR_MAX };
