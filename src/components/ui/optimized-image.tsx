import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

type OptimizedImageProps = Omit<ImageProps, "alt"> & {
  alt: string;
  containerClassName?: string;
  showReplaceHint?: boolean;
};

export function OptimizedImage({
  className,
  containerClassName,
  showReplaceHint = false,
  ...props
}: OptimizedImageProps) {
  return (
    <div className={cn("relative overflow-hidden bg-primary-100", containerClassName)}>
      <Image
        {...props}
        alt={props.alt}
        className={cn("object-cover", className)}
        placeholder="blur"
        blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTInIGhlaWdodD0nOCcgdmFyc2V0PScwIDAgMTIgOCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cmVjdCB3aWR0aD0nMTInIGhlaWdodD0nOCcgZmlsbD0nI0U4RERDRScvPjwvc3ZnPg=="
      />
      {showReplaceHint ? (
        <span className="pointer-events-none absolute bottom-2 right-2 rounded-md bg-cream-50/90 px-2 py-0.5 text-[9px] font-medium text-ink-500 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
          Admin: high-res photo
        </span>
      ) : null}
    </div>
  );
}
