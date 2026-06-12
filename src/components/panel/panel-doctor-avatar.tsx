import Image from "next/image";
import { cn } from "@/lib/utils";

function doctorInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

type PanelDoctorAvatarProps = {
  name: string;
  photoUrl?: string | null;
  size?: "sm" | "md";
  className?: string;
};

export function PanelDoctorAvatar({
  name,
  photoUrl,
  size = "md",
  className,
}: PanelDoctorAvatarProps) {
  const dimension = size === "sm" ? "size-8" : "size-9";

  if (photoUrl) {
    return (
      <span
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full ring-2 ring-white shadow-sm",
          dimension,
          className,
        )}
      >
        <Image
          src={photoUrl}
          alt={name}
          fill
          className="object-cover object-top"
          sizes={size === "sm" ? "32px" : "36px"}
        />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-panel-400 to-panel-600 text-xs font-bold text-white",
        dimension,
        className,
      )}
    >
      {doctorInitials(name)}
    </span>
  );
}
