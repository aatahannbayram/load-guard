type FaqItem = { question: string; answer: string };

type MedicalBusinessJsonLdProps = {
  name?: string;
  url?: string;
  description?: string;
  telephone?: string;
  addressLocality?: string;
  addressCountry?: string;
};

export function MedicalBusinessJsonLd({
  name = "See Well Eye Clinic",
  url,
  description = "Advanced eye care, eye surgery and oculoplastic aesthetics in Tirana, Albania.",
  telephone = "+35542337777",
  addressLocality = "Tirana",
  addressCountry = "AL",
}: MedicalBusinessJsonLdProps) {
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name,
    url,
    description,
    telephone,
    medicalSpecialty: "Ophthalmology",
    address: {
      "@type": "PostalAddress",
      addressLocality,
      addressCountry,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqPageJsonLd({ items }: { items: FaqItem[] }) {
  if (!items.length) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebPageJsonLd({
  name,
  description,
  url,
}: {
  name: string;
  description?: string;
  url: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
