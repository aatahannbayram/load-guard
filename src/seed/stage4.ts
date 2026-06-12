import type { Payload } from "payload";

const buildRichText = (...paragraphs: string[]) => ({
  root: {
    type: "root" as const,
    direction: "ltr" as const,
    format: "" as const,
    indent: 0,
    version: 1 as const,
    children: paragraphs.map((text) => ({
      type: "paragraph" as const,
      direction: "ltr" as const,
      format: "" as const,
      indent: 0,
      version: 1 as const,
      children: [
        {
          type: "text" as const,
          text,
          detail: 0,
          format: 0,
          mode: "normal" as const,
          style: "",
          version: 1 as const,
        },
      ],
    })),
  },
});

export async function seedStage4(payload: Payload) {
  console.log("Seeding pages, departments, and blog posts…");

  const pages = [
    {
      slug: "about",
      title: "About See Well",
      layout: [
        {
          blockType: "hero" as const,
          heading: "A clinic built on",
          accentWord: "experience",
          subheading:
            "For more than 13 years, See Well has provided advanced eye care and oculoplastic surgery in Tirana with a Turkish specialist team and modern diagnostic technology.",
          ctaLabel: "Book an Appointment",
          ctaHref: "/contact",
        },
        {
          blockType: "richText" as const,
          content: buildRichText(
            "See Well Eye Clinic is located in Blloku, the heart of Tirana. We combine ophthalmology, eye surgery, and oculofacial aesthetics under one roof, so patients receive coordinated care from consultation through follow-up.",
            "Our team includes experienced ophthalmologists, surgical assistants, and international patient coordinators. We focus on clear communication, thorough examinations, and treatment plans tailored to each patient.",
          ),
        },
        {
          blockType: "stats" as const,
          items: [
            { value: "13+", label: "Years of experience" },
            { value: "19", label: "Treatments & procedures" },
            { value: "5", label: "Specialist team members" },
            { value: "Blloku", label: "Central Tirana location" },
          ],
        },
      ],
      seo: {
        metaTitle: "About See Well Eye Clinic, Tirana",
        metaDescription:
          "Learn about See Well | 13+ years of eye care and oculoplastic surgery in Blloku, Tirana with a Turkish specialist team.",
      },
    },
    {
      slug: "health-tourism",
      title: "Health Tourism",
      layout: [
        {
          blockType: "hero" as const,
          heading: "Eye care in Tirana for",
          accentWord: "international patients",
          subheading:
            "Planning treatment abroad? Our team helps you coordinate consultations, scheduling, and follow-up, with English-speaking staff and a central location in Blloku.",
          ctaLabel: "Contact our team",
          ctaHref: "/contact",
        },
        {
          blockType: "richText" as const,
          content: buildRichText(
            "Albania is increasingly chosen for quality medical care combined with accessibility and comfort. See Well welcomes patients travelling from Europe, Turkey, and beyond for eye examinations, surgery, and oculofacial procedures.",
            "We provide clear information about your visit, expected timelines, and what to prepare before travel. Our coordinators assist with appointment scheduling and communication before and after your procedure.",
          ),
        },
        {
          blockType: "ctaBand" as const,
          heading: "Ready to plan your visit?",
          buttonLabel: "Request a consultation",
          buttonHref: "/health-tourism#health-tourism-form",
        },
      ],
      seo: {
        metaTitle: "Health Tourism | See Well Eye Clinic, Tirana",
        metaDescription:
          "International eye care in Tirana. Consultations, surgery, and coordinated support for patients travelling to Albania.",
      },
    },
    {
      slug: "contact",
      title: "Contact",
      layout: [
        {
          blockType: "hero" as const,
          heading: "Get in",
          accentWord: "touch",
          subheading:
            "Call us, send an email, or visit our clinic in Blloku. We respond to appointment requests as quickly as possible.",
          ctaLabel: "Call +355 42 337777",
          ctaHref: "tel:+35542337777",
        },
      ],
      seo: {
        metaTitle: "Contact See Well Eye Clinic, Tirana",
        metaDescription:
          "Contact See Well in Blloku, Tirana. Phone, email, opening hours, and directions.",
      },
    },
    {
      slug: "privacy-policy",
      title: "Privacy Policy",
      layout: [
        {
          blockType: "hero" as const,
          heading: "Privacy",
          accentWord: "policy",
          subheading:
            "How See Well Eye Clinic collects, stores, and protects your personal data (KVKK / GDPR).",
        },
        {
          blockType: "richText" as const,
          content: buildRichText(
            "We collect personal data only when you submit an appointment or health tourism request, or contact us directly.",
            "Data is encrypted at rest, used solely to respond to your request, and never sold to third parties.",
            "You may request access, correction, or deletion of your data by emailing info@seewell.com.al.",
          ),
        },
      ],
      seo: {
        metaTitle: "Privacy Policy | See Well Eye Clinic",
        metaDescription:
          "Privacy policy and data protection information for See Well Eye Clinic in Tirana.",
      },
    },
  ];

  for (const page of pages) {
    const existing = await payload.find({
      collection: "pages",
      where: { slug: { equals: page.slug } },
      limit: 1,
    });
    if (existing.totalDocs > 0) {
      console.log(`✓ Page exists, skipping: ${page.slug}`);
      continue;
    }
    await payload.create({
      collection: "pages",
      locale: "en",
      data: {
        ...page,
        _status: "published",
      },
    });
    console.log(`+ Page created: ${page.slug}`);
  }

  const services = await payload.find({
    collection: "services",
    limit: 100,
    depth: 0,
  });

  const byCategory = {
    examination: services.docs.filter((s) => s.category === "examination").map((s) => s.id),
    surgery: services.docs.filter((s) => s.category === "surgery").map((s) => s.id),
    oculofacial: services.docs.filter((s) => s.category === "oculofacial").map((s) => s.id),
  };

  const departments = [
    {
      slug: "examinations",
      title: "Examination & Diagnostics",
      order: 1,
      description: [
        "Comprehensive eye examinations and diagnostic tests using modern technology, the foundation for every treatment plan at See Well.",
      ],
      services: byCategory.examination,
    },
    {
      slug: "eye-surgery",
      title: "Eye Surgery",
      order: 2,
      description: [
        "From cataract and glaucoma surgery to vitrectomy and corneal transplantation, performed by our experienced ophthalmic surgeons.",
      ],
      services: byCategory.surgery,
    },
    {
      slug: "oculofacial-aesthetics",
      title: "Oculofacial & Aesthetics",
      order: 3,
      description: [
        "Eyelid surgery, aesthetic treatments, and oculofacial procedures that combine medical precision with natural-looking results.",
      ],
      services: byCategory.oculofacial,
    },
  ];

  for (const dept of departments) {
    const existing = await payload.find({
      collection: "departments",
      where: { slug: { equals: dept.slug } },
      limit: 1,
    });
    if (existing.totalDocs > 0) {
      console.log(`✓ Department exists, skipping: ${dept.slug}`);
      continue;
    }
    await payload.create({
      collection: "departments",
      locale: "en",
      data: {
        title: dept.title,
        slug: dept.slug,
        order: dept.order,
        description: buildRichText(...dept.description),
        services: dept.services,
        seo: {
          metaTitle: `${dept.title} | See Well, Tirana`,
        },
      },
    });
    console.log(`+ Department created: ${dept.slug}`);
  }

  const topi = await payload.find({
    collection: "doctors",
    where: { slug: { equals: "dr-rubin-topi" } },
    limit: 1,
  });
  const authorId = topi.docs[0]?.id;

  const blogPosts = [
    {
      slug: "understanding-cataract-surgery",
      title: "Understanding cataract surgery: what to expect",
      category: "treatments" as const,
      publishedAt: "2025-03-15",
      content: buildRichText(
        "Cataract surgery is one of the most common and effective eye procedures worldwide. At See Well, we use modern surgical techniques tailored to each patient's eye health and visual goals.",
        "A thorough pre-operative examination helps determine the right approach. Your surgeon will explain the steps, recovery timeline, and follow-up visits so you know what to expect before, during, and after the procedure.",
      ),
    },
    {
      slug: "eye-care-for-international-patients",
      title: "Eye care in Tirana: a guide for international patients",
      category: "health-tourism" as const,
      publishedAt: "2025-05-02",
      content: buildRichText(
        "Travelling for medical care requires planning. Start with a remote consultation or detailed enquiry so our team can advise on suitable treatments and scheduling.",
        "Tirana's Blloku district is easy to reach from the city centre. We recommend arranging accommodation nearby and allowing time for pre-operative tests and post-procedure follow-up before you travel home.",
      ),
    },
  ];

  for (const post of blogPosts) {
    const existing = await payload.find({
      collection: "blog-posts",
      where: { slug: { equals: post.slug } },
      limit: 1,
    });
    if (existing.totalDocs > 0) {
      console.log(`✓ Blog post exists, skipping: ${post.slug}`);
      continue;
    }
    await payload.create({
      collection: "blog-posts",
      locale: "en",
      data: {
        title: post.title,
        slug: post.slug,
        category: post.category,
        publishedAt: post.publishedAt,
        content: post.content,
        ...(authorId ? { author: authorId } : {}),
        _status: "published",
        seo: {
          metaTitle: `${post.title} | See Well Blog`,
          metaDescription: post.content.root.children[0]?.children?.[0]
            ? String((post.content.root.children[0].children[0] as { text?: string }).text ?? "").slice(0, 160)
            : "",
        },
      },
    });
    console.log(`+ Blog post created: ${post.slug}`);
  }

  console.log("Stage 4 content seed complete.");
}
