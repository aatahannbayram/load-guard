import React from "react";
import Link from "next/link";

/** Brand block above CMS navigation, mirrors panel sidebar header. */
export function AdminBeforeNav() {
  return (
    <div className="sw-admin-brand">
      <div className="sw-admin-brand__row">
        <div className="sw-admin-icon sw-admin-icon--lg" aria-hidden>
          SW
        </div>
        <div className="sw-admin-brand__text">
          <p className="sw-admin-brand__title">See Well CMS</p>
          <p className="sw-admin-brand__subtitle">İçerik yönetimi</p>
        </div>
      </div>
      <Link href="/panel" className="sw-admin-panel-link">
        ← Klinik paneline dön
      </Link>
    </div>
  );
}
