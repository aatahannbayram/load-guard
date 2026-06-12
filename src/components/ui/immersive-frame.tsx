"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ImmersiveFrameProps = {
  children: ReactNode;
  imageSrc: string;
  imageAlt: string;
  className?: string;
  contentClassName?: string;
  priority?: boolean;
  overlay?: "default" | "center";
};

export function ImmersiveFrame({
  children,
  imageSrc,
  imageAlt,
  className,
  contentClassName,
  priority = false,
  overlay = "default",
}: ImmersiveFrameProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-[1.75rem] shadow-lift",
        className,
      )}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover"
        priority={priority}
        sizes="(max-width: 1280px) 100vw, 1440px"
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0",
          overlay === "center"
            ? "bg-gradient-to-t from-primary-950/80 via-primary-950/45 to-primary-950/20"
            : "bg-gradient-to-t from-primary-950/88 via-primary-950/50 to-primary-950/15",
        )}
      />
      {overlay === "default" ? (
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-primary-950/80 via-primary-950/35 to-transparent lg:from-primary-950/85 lg:via-primary-950/25"
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-primary-950/45 via-primary-950/25 to-primary-950/65"
        />
      )}
      <div aria-hidden className="site-grain absolute inset-0 opacity-[0.05]" />
      <div className={cn("relative z-10", contentClassName)}>{children}</div>
    </div>
  );
}
