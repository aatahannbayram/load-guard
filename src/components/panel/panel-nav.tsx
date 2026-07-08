"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  BarChart3,
  Building2,
  CheckSquare,
  FileText,
  KanbanSquare,
  LayoutDashboard,
  LayoutGrid,
  Search,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { PanelNavCounts } from "@/lib/panel/nav-counts";
import { PANEL_PERMISSIONS, type PanelPermissionKey } from "@/lib/panel/permissions";
import type { User } from "@/payload-types";
import { usePanelSidebar } from "@/components/panel/panel-sidebar-context";

const PERMISSION_ICONS: Record<PanelPermissionKey, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  leads: Users,
  companies: Building2,
  pipeline: KanbanSquare,
  activities: CheckSquare,
  settings: Settings,
};

const PERMISSION_BADGES: Partial<Record<PanelPermissionKey, keyof PanelNavCounts>> = {
  leads: "leads",
  activities: "followUps",
};

type ToolNavItem = {
  href: string;
  labelKey: string;
  icon: React.ComponentType<{ className?: string }>;
};

const toolsNav: ToolNavItem[] = [
  { href: "/admin", labelKey: "cms", icon: LayoutGrid },
  { href: "/panel/ai", labelKey: "ai", icon: Sparkles },
  { href: "/panel/seo", labelKey: "seo", icon: Search },
  { href: "/panel/analytics", labelKey: "analytics", icon: BarChart3 },
  { href: "/panel/blog", labelKey: "blog", icon: FileText },
];

function NavLink({
  href,
  icon: Icon,
  label,
  active,
  badge,
  collapsed,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active: boolean;
  badge?: number;
  collapsed: boolean;
}) {
  return (
    <Link
      href={href}
      title={collapsed ? label : undefined}
      className={cn(
        "flex cursor-pointer items-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-panel-500/40",
        collapsed ? "justify-center px-2 py-2.5" : "justify-between gap-2 px-3 py-2.5",
        active
          ? "bg-accent-500 text-ink-950 shadow-panel"
          : "text-panel-muted hover:bg-panel-50 hover:text-panel-ink",
      )}
    >
      <span className={cn("relative flex min-w-0 items-center", collapsed ? "justify-center" : "gap-2.5")}>
        <Icon className="size-4 shrink-0" aria-hidden />
        {!collapsed ? label : null}
        {collapsed && badge != null && badge > 0 ? (
          <span className="absolute -right-1 -top-1 size-2 rounded-full bg-amber-400 ring-2 ring-panel-surface" />
        ) : null}
      </span>
      {!collapsed && badge != null && badge > 0 ? (
        <span
          className={cn(
            "inline-flex min-w-[1.25rem] shrink-0 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums",
            active ? "bg-white/20 text-white" : "bg-panel-100 text-panel-700",
          )}
        >
          {badge > 99 ? "99+" : badge}
        </span>
      ) : null}
    </Link>
  );
}

export function PanelNav({
  role,
  permissions,
  counts,
}: {
  role: User["role"];
  permissions: PanelPermissionKey[];
  counts: PanelNavCounts;
}) {
  const t = useTranslations("panel.nav");
  const pathname = usePathname();
  const { collapsed } = usePanelSidebar();

  const isActive = (href: string) => {
    if (href === "/panel") return pathname === "/panel";
    if (href === "/admin") return pathname.startsWith("/admin");
    return pathname.startsWith(href);
  };

  const mainNav = PANEL_PERMISSIONS.filter((def) => permissions.includes(def.key));

  return (
    <nav className="space-y-4">
      <div>
        {!collapsed ? (
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-panel-muted">
            {t("general")}
          </p>
        ) : (
          <div className="mb-2 border-t border-panel-border/80 pt-2 first:border-0 first:pt-0" />
        )}
        <div className="space-y-0.5">
          {mainNav.map((def) => (
            <NavLink
              key={def.href}
              href={def.href}
              icon={PERMISSION_ICONS[def.key]}
              label={t(def.labelKey)}
              active={isActive(def.href)}
              badge={PERMISSION_BADGES[def.key] ? counts[PERMISSION_BADGES[def.key]!] : undefined}
              collapsed={collapsed}
            />
          ))}
        </div>
      </div>

      {role === "admin" ? (
        <div>
          {!collapsed ? (
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-panel-muted">
              {t("tools")}
            </p>
          ) : (
            <div className="mb-2 border-t border-panel-border/80 pt-2" />
          )}
          <div className="space-y-0.5">
            {toolsNav.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                icon={item.icon}
                label={t(item.labelKey)}
                active={isActive(item.href)}
                collapsed={collapsed}
              />
            ))}
          </div>
        </div>
      ) : null}
    </nav>
  );
}
