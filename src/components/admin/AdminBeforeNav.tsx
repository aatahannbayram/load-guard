"use client";

import React from "react";
import Link from "next/link";
import { useTranslation } from "@payloadcms/ui";

import { pickAdminCopy } from "@/lib/cms-admin";

/** Brand block above CMS navigation, mirrors panel sidebar header. */
export function AdminBeforeNav() {
  const { i18n } = useTranslation();
  const copy = pickAdminCopy(i18n.language);

  return (
    <div className="sw-admin-brand">
      <div className="sw-admin-brand__row">
        <div className="sw-admin-icon sw-admin-icon--lg" aria-hidden>
          LG
        </div>
        <div className="sw-admin-brand__text">
          <p className="sw-admin-brand__title">Load Guard Solutions CMS</p>
          <p className="sw-admin-brand__subtitle">{copy.brandSubtitle}</p>
        </div>
      </div>
      <Link href="/panel" className="sw-admin-panel-link">
        {copy.backToPanel}
      </Link>
    </div>
  );
}
