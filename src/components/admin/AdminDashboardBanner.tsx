import React from "react";
import Link from "next/link";

const quickLinks = [
  { href: "/admin/collections/doctors", label: "Doktorlar" },
  { href: "/admin/collections/blog-posts", label: "Blog yazıları" },
  { href: "/admin/collections/services", label: "Hizmetler" },
  { href: "/admin/collections/media", label: "Medya kütüphanesi" },
  { href: "/panel", label: "Klinik paneli" },
] as const;

/** Dashboard intro, same visual language as panel welcome cards. */
export function AdminDashboardBanner() {
  return (
    <div className="sw-admin-dashboard-banner">
      <div className="sw-admin-dashboard-banner__copy">
        <p className="sw-admin-dashboard-banner__eyebrow">İçerik merkezi</p>
        <h2 className="sw-admin-dashboard-banner__title">
          Web sitesi içeriğini buradan yönetin
        </h2>
        <p className="sw-admin-dashboard-banner__desc">
          Doktor profilleri, blog, hizmetler ve sayfalar panelden bağımsız Payload
          CMS üzerinde düzenlenir. Randevu ve lead işlemleri için{" "}
          <Link href="/panel">klinik paneline</Link> geçin.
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
