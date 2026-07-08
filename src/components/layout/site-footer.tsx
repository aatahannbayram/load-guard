import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { EyebrowLabel } from "@/components/ui/eyebrow-label";
import { Link } from "@/i18n/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/icons/social-icons";
import type { Setting } from "@/payload-types";

type SiteFooterProps = {
  settings: Setting | null;
};

export async function SiteFooter({ settings }: SiteFooterProps) {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const tCommon = await getTranslations("common");
  const year = new Date().getFullYear();

  const phone = settings?.contact?.phone || null;
  const mobile = settings?.contact?.mobile || null;
  const email = settings?.contact?.email || null;
  const address = settings?.contact?.address || null;
  const weekdays = settings?.workingHours?.weekdays || null;
  const saturday = settings?.workingHours?.saturday || null;
  const facebook = settings?.social?.facebook || null;
  const instagram = settings?.social?.instagram || null;

  return (
    <footer id="contact" className="mt-8 border-t border-cream-300 bg-cream-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Image
            src="/assets/brand/logo-lockup.png"
            alt="Load Guard Solutions"
            width={79}
            height={80}
            className="h-20 w-auto"
          />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-600">
            {tCommon("tagline")}
          </p>
          {facebook || instagram ? (
            <div className="mt-5 flex gap-2">
              {facebook ? (
                <a
                  href={facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("socialFacebook")}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-cream-300 bg-cream-100 text-ink-700 transition-colors hover:border-accent-300 hover:bg-white hover:text-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40"
                >
                  <FacebookIcon />
                </a>
              ) : null}
              {instagram ? (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("socialInstagram")}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-cream-300 bg-cream-100 text-ink-700 transition-colors hover:border-accent-300 hover:bg-white hover:text-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40"
                >
                  <InstagramIcon />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>

        <div>
          <EyebrowLabel as="p" className="text-ink-500">
            {tNav("contact")}
          </EyebrowLabel>
          <ul className="mt-4 space-y-3 text-sm text-ink-700">
            {address ? (
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-600" />
                <span>{address}</span>
              </li>
            ) : null}
            {phone ? (
              <li>
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 hover:text-ink-950"
                >
                  <Phone className="size-4 text-accent-600" />
                  {phone}
                </a>
              </li>
            ) : null}
            {mobile ? (
              <li>
                <a
                  href={`tel:${mobile.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 hover:text-ink-950"
                >
                  <Phone className="size-4 text-accent-600" />
                  {mobile}
                </a>
              </li>
            ) : null}
            {email ? (
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 hover:text-ink-950"
                >
                  <Mail className="size-4 text-accent-600" />
                  {email}
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <div>
          {weekdays || saturday ? (
            <>
              <EyebrowLabel as="p" className="text-ink-500">
                {t("hoursTitle")}
              </EyebrowLabel>
              <ul className="mt-4 space-y-2 text-sm text-ink-700">
                {weekdays ? <li>{weekdays}</li> : null}
                {saturday ? <li>{saturday}</li> : null}
              </ul>
            </>
          ) : null}
          <nav className="mt-6 flex flex-col gap-2 text-sm">
            <Link href="/solutions" className="text-ink-600 hover:text-ink-950">
              {tNav("solutions")}
            </Link>
            <Link href="/products" className="text-ink-600 hover:text-ink-950">
              {tNav("products")}
            </Link>
            <Link href="/about" className="text-ink-600 hover:text-ink-950">
              {tNav("about")}
            </Link>
            <Link href="/blog" className="text-ink-600 hover:text-ink-950">
              {tNav("resources")}
            </Link>
            <Link href="/contact" className="text-ink-600 hover:text-ink-950">
              {tNav("contact")}
            </Link>
          </nav>
        </div>
      </div>

      <div className="border-t border-cream-300">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {tCommon("brand")}. {t("rights")}
          </p>
          <p>{t("disclaimer")}</p>
        </div>
      </div>
    </footer>
  );
}
