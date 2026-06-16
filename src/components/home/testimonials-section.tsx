import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/home/section-intro";
import { TestimonialsShowcase } from "@/components/home/testimonials-showcase";

export async function TestimonialsSection() {
  const t = await getTranslations("home.testimonials");
  const quotes = t.raw("items") as Array<{
    quote: string;
    author: string;
    detail: string;
    tag?: string;
  }>;

  return (
    <section className="border-t border-cream-300/80 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionIntro
            eyebrow={t("eyebrow")}
            title={
              <>
                {t("title")}{" "}
                <em className="font-normal text-accent-800">{t("titleAccent")}</em>
              </>
            }
          />
        </Reveal>

        <TestimonialsShowcase
          items={quotes}
          ratingValue={t("ratingValue")}
          ratingSuffix={t("ratingSuffix")}
          ratingSummary={t("ratingSummary")}
          googleRatingLabel={t("googleRatingLabel")}
          viewAllLabel={t("viewAll")}
          carouselLabel={t("carouselLabel")}
        />
      </div>
    </section>
  );
}
