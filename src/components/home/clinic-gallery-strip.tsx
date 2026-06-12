import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/reveal";
import { CLINIC_GALLERY_STRIP } from "@/lib/visual-assets";

export async function ClinicGalleryStrip() {
  const t = await getTranslations("home.galleryStrip");

  const photos = CLINIC_GALLERY_STRIP.map((photo, index) => ({
    ...photo,
    alt: t(`photos.${index}.alt`),
  }));

  return (
    <section aria-label={t("ariaLabel")} className="relative -mt-4 px-4 sm:-mt-6 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-cream-300/70 bg-cream-100/80 shadow-soft sm:rounded-[1.35rem]">
            <div className="grid h-[min(62vw,17rem)] grid-cols-5 grid-rows-2 gap-px sm:h-[min(46vw,20rem)] sm:gap-0.5 md:h-[min(38vw,24rem)]">
              {photos.map((photo) => (
                <div key={photo.src} className={`relative overflow-hidden ${photo.className}`}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    sizes="(max-width: 768px) 55vw, 33vw"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-primary-950/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
