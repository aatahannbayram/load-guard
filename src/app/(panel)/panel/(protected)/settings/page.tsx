import Link from "next/link";
import { redirect } from "next/navigation";
import { Search, Settings, Shield, Users, BarChart3 } from "lucide-react";
import { requirePanelUser } from "@/lib/panel/auth";
import { getDoctorPanelUsers } from "@/actions/panel-permissions";
import { PanelPermissionsSettings } from "@/components/panel/panel-permissions-settings";

export default async function PanelSettingsPage() {
  const user = await requirePanelUser();
  if (user.role !== "admin") redirect("/panel");

  const doctorUsers = await getDoctorPanelUsers();

  const links = [
    {
      href: "/admin/collections/users",
      label: "Kullanıcı yönetimi",
      description: "Panel ve CMS kullanıcı rollerini yönetin.",
      icon: Users,
    },
    {
      href: "/admin/collections/audit-logs",
      label: "Erişim günlükleri",
      description: "Hasta verisi erişim kayıtları (KVKK/GDPR).",
      icon: Shield,
    },
    {
      href: "/admin/globals/settings",
      label: "Site ayarları",
      description: "Genel klinik bilgileri ve iletişim.",
      icon: Settings,
    },
    {
      href: "/panel/analytics",
      label: "Web analitik",
      description: "Site trafiği, dönüşümler ve GA4 / Meta entegrasyonları.",
      icon: BarChart3,
    },
    {
      href: "/panel/seo",
      label: "SEO & AEO",
      description: "Arama motoru ve AI cevap motoru denetimi.",
      icon: Search,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-h1 font-medium text-ink-950">Ayarlar</h1>
        <p className="mt-2 text-sm text-ink-500">
          Yönetim bağlantıları Payload CMS üzerinden açılır.
        </p>
      </div>

      <PanelPermissionsSettings doctors={doctorUsers} />

      <div className="grid gap-4 sm:grid-cols-2">
        {links.map(({ href, label, description, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group cursor-pointer rounded-card border border-cream-300/90 bg-cream-50/95 p-5 shadow-soft transition-shadow hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
          >
            <div className="mb-3 inline-flex size-10 items-center justify-center rounded-xl bg-primary-100/80 text-primary-800">
              <Icon className="size-4" aria-hidden />
            </div>
            <p className="font-display text-lg font-medium text-ink-950">{label}</p>
            <p className="mt-1 text-sm text-ink-500">{description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
