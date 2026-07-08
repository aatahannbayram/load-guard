import { Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Setting } from "@/payload-types";
import { Reveal } from "@/components/ui/reveal";
import { PillButtonLink } from "@/components/ui/pill-button-link";

type LocationSectionProps = {
  settings: Setting | null;
};

export async function LocationSection({ settings }: LocationSectionProps) {
  const t = await getTranslations("home.location");

  const contactRows = [
    settings?.contact?.address
      ? { icon: MapPin, value: settings.contact.address, href: undefined }
      : null,
    settings?.contact?.phone
      ? {
          icon: Phone,
          value: settings.contact.phone,
          href: `tel:${settings.contact.phone.replace(/\s/g, "")}`,
        }
      : null,
    settings?.contact?.email
      ? { icon: Mail, value: settings.contact.email, href: `mailto:${settings.contact.email}` }
      : null,
  ].filter((row): row is { icon: typeof MapPin; value: string; href?: string } => row !== null);

  return (
    <section id="contact" className="scroll-mt-24 border-t border-cream-300/80 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 rounded-[1.5rem] bg-primary-900 px-7 py-10 shadow-lift lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-14">
          <Reveal className="max-w-lg">
            <p className="inline-flex rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
              {t("eyebrow")}
            </p>
            <h2 className="mt-4 font-display text-h1 font-semibold tracking-tight text-white">
              {t("title")}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">{t("subtitle")}</p>
          </Reveal>

          <Reveal delay={0.05} className="flex flex-col items-start gap-5 lg:items-end">
            {contactRows.length > 0 ? (
              <ul className="flex flex-col gap-2.5">
                {contactRows.map((row) => (
                  <li key={row.value} className="flex items-center gap-2.5 text-sm text-white/85">
                    <row.icon className="size-4 shrink-0 text-accent-400" aria-hidden />
                    {row.href ? (
                      <a href={row.href} className="hover:text-white">
                        {row.value}
                      </a>
                    ) : (
                      <span>{row.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : null}
            <PillButtonLink href="/contact" variant="light" magnetic={false}>
              {t("cta")}
            </PillButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
