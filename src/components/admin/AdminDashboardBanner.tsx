"use client";

import React from "react";
import Link from "next/link";
import { useTranslation } from "@payloadcms/ui";

import { pickAdminCopy } from "@/lib/cms-admin";

/** Dashboard intro, same visual language as panel welcome cards. */
export function AdminDashboardBanner() {
  const { i18n } = useTranslation();
  const copy = pickAdminCopy(i18n.language);

  const quickLinks = [
    { href: "/admin/collections/doctors", label: copy.quickDoctors },
    { href: "/admin/collections/blog-posts", label: copy.quickBlog },
    { href: "/admin/collections/services", label: copy.quickServices },
    { href: "/admin/collections/media", label: copy.quickMedia },
    { href: "/panel", label: copy.quickPanel },
  ] as const;

  return (
    <div className="sw-admin-dashboard-banner">
      <div className="sw-admin-dashboard-banner__copy">
        <p className="sw-admin-dashboard-banner__eyebrow">{copy.dashboardEyebrow}</p>
        <h2 className="sw-admin-dashboard-banner__title">{copy.dashboardTitle}</h2>
        <p className="sw-admin-dashboard-banner__desc">
          {copy.dashboardDesc}{" "}
          <Link href="/panel">{copy.dashboardDescLink}</Link>.
        </p>
      </div>
      <div className="sw-admin-dashboard-banner__links">
        {quickLinks.map((item) => (
          <Link key={item.href} href={item.href} className="sw-admin-quick-link">
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
