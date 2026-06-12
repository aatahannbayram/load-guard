"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  BarChart3,
  CalendarDays,
  CalendarPlus,
  ClipboardList,
  FileText,
  Globe2,
  LayoutDashboard,
  LayoutGrid,
  Search,
  Settings,
  Sparkles,
  Stethoscope,
  TrendingUp,
  UserRound,
  Users,
  UserCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { PanelNavCounts } from "@/lib/panel/nav-counts";
import type { User } from "@/payload-types";
import { usePanelSidebar } from "@/components/panel/panel-sidebar-context";

type NavItem = {
  href: string;
  labelKey: string;
  icon: React.ComponentType<{ className?: string }>;
  roles?: User["role"][];
  badgeKey?: keyof PanelNavCounts;
};

const generalNav: NavItem[] = [
  { href: "/panel", labelKey: "dashboard", icon: LayoutDashboard, roles: ["admin", "reception"] },
  {
    href: "/panel/booking",
    labelKey: "booking",
    icon: CalendarPlus,
    roles: ["admin", "reception"],
    badgeKey: "appointments",
  },
  {
    href: "/panel/leads",
    labelKey: "leads",
    icon: Users,
    roles: ["admin", "reception"],
    badgeKey: "pending",
  },
  { href: "/panel/operations", labelKey: "operations", icon: Stethoscope, roles: ["admin", "reception"] },
  {
    href: "/panel/appointments",
    labelKey: "appointments",
    icon: CalendarDays,
    roles: ["admin", "reception"],
    badgeKey: "appointments",
  },
  {
    href: "/panel/health-tourism",
    labelKey: "healthTourism",
    icon: Globe2,
    roles: ["admin", "reception"],
    badgeKey: "healthTourism",
  },
  {
    href: "/panel/requests",
    labelKey: "requests",
    icon: ClipboardList,
    roles: ["admin", "reception"],
    badgeKey: "requests",
  },
  { href: "/panel/patients", labelKey: "patients", icon: UserRound, roles: ["admin", "reception"] },
  { href: "/panel/revenue", labelKey: "revenue", icon: TrendingUp, roles: ["admin", "reception"] },
];

const contentNav: NavItem[] = [
  { href: "/panel/doctors", labelKey: "doctors", icon: UserCircle2, roles: ["admin", "editor"] },
  { href: "/panel/blog", labelKey: "blog", icon: FileText, roles: ["admin", "editor"] },
];

const toolsNav: NavItem[] = [
  { href: "/admin", labelKey: "cms", icon: LayoutGrid, roles: ["admin", "editor"] },
  { href: "/panel/ai", labelKey: "ai", icon: Sparkles, roles: ["admin", "editor"] },
  { href: "/panel/seo", labelKey: "seo", icon: Search, roles: ["admin", "editor"] },
  { href: "/panel/analytics", labelKey: "analytics", icon: BarChart3, roles: ["admin", "editor"] },
  { href: "/panel/settings", labelKey: "settings", icon: Settings, roles: ["admin"] },
];

function NavLink({
  item,
  label,
  active,
  badge,
  collapsed,
}: {
  item: NavItem;
  label: string;
  active: boolean;
  badge?: number;
  collapsed: boolean;
}) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      title={collapsed ? label : undefined}
      className={cn(
        "flex cursor-pointer items-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-panel-500/40",
        collapsed ? "justify-center px-2 py-2.5" : "justify-between gap-2 px-3 py-2.5",
        active
          ? "bg-panel-600 text-white shadow-panel"
          : "text-panel-muted hover:bg-panel-50 hover:text-panel-ink",
      )}
    >
      <span
        className={cn(
          "relative flex min-w-0 items-center",
          collapsed ? "justify-center" : "gap-2.5",
        )}
      >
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

function NavSection({
  title,
  items,
  role,
  counts,
  collapsed,
  pendingBadge,
  isActive,
}: {
  title: string;
  items: NavItem[];
  role: User["role"];
  counts: PanelNavCounts;
  collapsed: boolean;
  pendingBadge: number;
  isActive: (href: string) => boolean;
}) {
  const t = useTranslations("panel.nav");
  const visible = items.filter((item) => !item.roles || item.roles.includes(role));
  if (visible.length === 0) return null;

  return (
    <div>
      {!collapsed ? (
        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-panel-muted">
          {title}
        </p>
      ) : (
        <div className="mb-2 border-t border-panel-border/80 pt-2 first:border-0 first:pt-0" />
      )}
      <div className="space-y-0.5">
        {visible.map((item) => {
          let badge = item.badgeKey ? counts[item.badgeKey] : undefined;
          if (item.href === "/panel/requests" && pendingBadge > 0) {
            badge = pendingBadge;
          }
          return (
            <NavLink
              key={item.href}
              item={item}
              label={t(item.labelKey)}
              active={isActive(item.href)}
              badge={badge}
              collapsed={collapsed}
            />
          );
        })}
      </div>
    </div>
  );
}

export function PanelNav({
  role,
  counts,
}: {
  role: User["role"];
  counts: PanelNavCounts;
}) {
  const t = useTranslations("panel.nav");
  const pathname = usePathname();
  const { collapsed } = usePanelSidebar();

  const isActive = (href: string) => {
    if (href === "/panel") return pathname === "/panel";
    if (href === "/admin") return pathname.startsWith("/admin");
    if (href === "/panel/revenue") return pathname.startsWith("/panel/revenue");
    return pathname.startsWith(href);
  };

  const pendingBadge = counts.pending;

  return (
    <nav className="space-y-4">
      <NavSection
        title={t("general")}
        items={generalNav}
        role={role}
        counts={counts}
        collapsed={collapsed}
        pendingBadge={pendingBadge}
        isActive={isActive}
      />

      {!collapsed && pendingBadge > 0 ? (
        <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
          {t("pendingBadge", { count: pendingBadge })}
        </p>
      ) : null}

      <NavSection
        title={t("content")}
        items={contentNav}
        role={role}
        counts={counts}
        collapsed={collapsed}
        pendingBadge={pendingBadge}
        isActive={isActive}
      />

      <NavSection
        title={t("tools")}
        items={toolsNav}
        role={role}
        counts={counts}
        collapsed={collapsed}
        pendingBadge={pendingBadge}
        isActive={isActive}
      />
    </nav>
  );
}
