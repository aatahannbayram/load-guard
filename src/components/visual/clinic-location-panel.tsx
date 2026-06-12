import Image from "next/image";
import type { ReactNode } from "react";
import { Clock, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { CLINIC_MAP_EMBED } from "@/lib/visual-assets";
import { cn } from "@/lib/utils";

export type ClinicLocationPanelLabels = {
  iframeTitle: string;
  openMaps: string;
  hoursTitle: string;
  contactTitle: string;
  exteriorAlt: string;
  directions?: string;
};

export type ClinicLocationPanelProps = {
  address: string;
  phone: string;
  mobile: string;
  email: string;
  weekdays: string;
  saturday: string;
  mapsUrl: string;
  exteriorImageSrc: string;
  labels: ClinicLocationPanelLabels;
  intro?: ReactNode;
  className?: string;
};

export function ClinicLocationPanel({
  address,
  phone,
  mobile,
  email,
  weekdays,
  saturday,
  mapsUrl,
  exteriorImageSrc,
  labels,
  intro,
  className,
}: ClinicLocationPanelProps) {
  return (
    <div className={cn(className)}>
      {intro}

      <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-5">
        <Reveal delay={0.05}>
          <div className="relative aspect-[16/11] overflow-hidden rounded-[1.25rem] border border-cream-300/70 shadow-soft sm:aspect-[16/10]">
            <iframe
              title={labels.iframeTitle}
              src={CLINIC_MAP_EMBED}
              className="absolute inset-0 size-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-3 sm:gap-4">
          <div className="relative min-h-[9.5rem] flex-1 overflow-hidden rounded-[1.25rem] border border-cream-300/70 shadow-soft sm:min-h-[10.5rem]">
            <Image
              src={exteriorImageSrc}
              alt={labels.exteriorAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-primary-950/75 via-primary-950/10 to-transparent"
            />
            <p className="absolute bottom-4 left-4 right-4 text-sm font-medium leading-snug text-white">
              {address}
            </p>
          </div>

          <div className="glass-panel rounded-[1.25rem] p-4 sm:p-5">
            <p className="text-sm font-semibold text-ink-950">{labels.contactTitle}</p>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-700">
              <li>
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-accent-600"
                >
                  <Phone className="size-4 shrink-0 text-accent-500" aria-hidden />
                  {phone}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${mobile.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-accent-600"
                >
                  <Smartphone className="size-4 shrink-0 text-accent-500" aria-hidden />
                  {mobile}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-accent-600"
                >
                  <Mail className="size-4 shrink-0 text-accent-500" aria-hidden />
                  {email}
                </a>
              </li>
              <li>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-accent-600"
                >
                  <MapPin className="size-4 shrink-0 text-accent-500" aria-hidden />
                  {labels.openMaps}
                </a>
              </li>
            </ul>
          </div>

          <div className="glass-panel rounded-[1.25rem] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-800 text-cream-50">
                <Clock className="size-4" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink-950">{labels.hoursTitle}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {weekdays}
                  <br />
                  {saturday}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {labels.directions ? (
        <div className="mt-6 lg:hidden">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-5 py-2.5 text-sm font-medium text-primary-800 transition-colors hover:bg-primary-100"
          >
            <MapPin className="size-4" aria-hidden />
            {labels.directions}
          </a>
        </div>
      ) : null}
    </div>
  );
}
