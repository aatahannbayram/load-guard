import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

type DoctorProfileGalleryProps = {
  images: Array<{ src: string; alt: string }>;
};

export function DoctorProfileGallery({ images }: DoctorProfileGalleryProps) {
  const [primary, ...rest] = images;

  return (
    <Reveal className="mb-10">
      <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] shadow-lift sm:row-span-2 sm:aspect-auto sm:min-h-[280px]">
          <Image
            src={primary.src}
            alt={primary.alt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 100vw, 50vw"
            priority
          />
        </div>
        {rest.map((image) => (
          <div
            key={image.src}
            className="relative aspect-[16/10] overflow-hidden rounded-[1rem] shadow-soft"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="25vw"
            />
          </div>
        ))}
      </div>
    </Reveal>
  );
}
