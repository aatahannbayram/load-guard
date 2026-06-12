"use client";

import Image from "next/image";
import { ArrowUpRight, Globe2, HeartPulse, Stethoscope, Users } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { ImageReveal } from "@/components/motion/image-reveal";
import { getMediaAlt, getMediaUrl } from "@/lib/media";
import { getDoctorPortrait, PHOTO_REPLACE_NOTE } from "@/lib/visual-assets";
import type { Doctor } from "@/payload-types";

type DoctorCardProps = {
  doctor: Doctor;
  viewProfileLabel: string;
  placeholderNote?: string;
};

const roleIcons = [Stethoscope, HeartPulse, Users, Globe2] as const;

export function DoctorCard({
  doctor,
  viewProfileLabel,
}: DoctorCardProps) {
  const reduced = useReducedMotion();
  const photoUrl = getMediaUrl(doctor.photo, "card") ?? getDoctorPortrait(doctor.slug);
  const RoleIcon = roleIcons[(doctor.order ?? 0) % roleIcons.length] ?? Stethoscope;
  const initials = doctor.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <motion.div
      whileHover={
        reduced
          ? undefined
          : {
              scale: 1.02,
              y: -3,
              boxShadow:
                "0 2px 4px rgb(21 32 30 / 0.06), 0 12px 28px rgb(21 32 30 / 0.1)",
            }
      }
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
      className="group h-full"
    >
      <Link
        href={`/doctors/${doctor.slug}`}
        className="relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[1.25rem] border border-cream-300 bg-cream-50 shadow-soft transition-shadow hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
      >
        <ImageReveal className="relative aspect-[4/3] w-full bg-primary-100">
          <div className="relative aspect-[4/3] min-h-[12rem] w-full overflow-hidden">
            {photoUrl ? (
              <>
                <Image
                  src={photoUrl}
                  alt={getMediaAlt(doctor.photo, doctor.name)}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {!getMediaUrl(doctor.photo, "card") ? (
                  <span className="absolute right-2 top-2 max-w-[10rem] rounded-md bg-cream-50/90 px-2 py-1 text-[9px] leading-snug text-ink-500 opacity-0 transition-opacity group-hover:opacity-100">
                    {PHOTO_REPLACE_NOTE}
                  </span>
                ) : null}
              </>
            ) : (
              <div className="relative flex h-full flex-col items-center justify-center bg-gradient-to-br from-primary-700 to-primary-900 p-6">
                <span className="font-display text-4xl font-medium text-cream-50/40">
                  {initials}
                </span>
                <RoleIcon className="mt-4 size-8 text-accent-300/50" aria-hidden />
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-950/80 via-transparent to-transparent" />
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-primary-950/90 via-primary-950/25 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <div className="mb-2 inline-flex size-8 items-center justify-center rounded-full bg-accent-400/90 text-primary-900">
                <RoleIcon className="size-4" aria-hidden />
              </div>
              {doctor.specialty ? (
                <p className="line-clamp-2 text-sm text-primary-100">{doctor.specialty}</p>
              ) : null}
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent-300">
                {viewProfileLabel}
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </div>
          </div>
        </ImageReveal>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-h3 font-medium text-ink-950">{doctor.name}</h3>
          <p className="mt-1 text-sm font-medium text-primary-700">{doctor.title}</p>
          {doctor.specialty ? (
            <p className="mt-2 line-clamp-2 text-sm text-ink-500">{doctor.specialty}</p>
          ) : null}
        </div>
      </Link>
    </motion.div>
  );
}
