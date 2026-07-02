/**
 * Seed script, cleaned content migrated from seewell.com.al (client-owned).
 * Spelling/grammar fixed ("previlige"→"privilege", "Tehnology"→"Technology",
 * "boy socket"→"bone socket"), single language (English), no guarantee claims.
 *
 * Run AFTER filling .env:  npm run seed
 */
// NOTE: payload + config are imported dynamically inside run().
// Static imports of the Payload config cause `payload run` (tsx) to
// terminate the process silently before the script body executes.

type LexicalText = {
  type: "text";
  text: string;
  detail: number;
  format: number;
  mode: "normal";
  style: string;
  version: 1;
};

const richText = (...paragraphs: string[]) => ({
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
          type: "text",
          text,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          version: 1,
        } satisfies LexicalText,
      ],
    })),
  },
});

type ServiceSeed = {
  title: string;
  slug: string;
  category: "examination" | "surgery" | "oculofacial";
  excerpt: string;
  content: string[];
  order: number;
};

const services: ServiceSeed[] = [
  {
    title: "Examination & Tests",
    slug: "examination-and-tests",
    category: "examination",
    excerpt:
      "Comprehensive eye examinations and diagnostic tests using advanced ophthalmic equipment for an accurate diagnosis in every field of ophthalmology.",
    content: [
      "See Well is equipped to provide diagnostic services in every field of ophthalmology. We know the importance of experience and technology in healthcare, so we utilise advanced diagnostic equipment to ensure an accurate diagnosis.",
      "Examinations are available Monday through Saturday. Most diagnostic tests are completed during a single visit, and your doctor will discuss the results and treatment options with you on the same day.",
    ],
    order: 1,
  },
  {
    title: "Cataract Surgery",
    slug: "cataract-surgery",
    category: "surgery",
    excerpt:
      "Modern phacoemulsification cataract surgery with premium intraocular lens options, performed by experienced surgeons.",
    content: [
      "A cataract is a clouding of the eye's natural lens that gradually reduces vision. Cataract surgery replaces the clouded lens with a clear artificial intraocular lens (IOL).",
      "Our surgeons use modern phacoemulsification techniques through a micro-incision, which typically allows a fast recovery. A range of IOL options, including multifocal and toric lenses, can be discussed during your consultation.",
    ],
    order: 2,
  },
  {
    title: "Glaucoma Treatment",
    slug: "glaucoma-treatment",
    category: "surgery",
    excerpt:
      "Early diagnosis and personalised treatment of glaucoma, from eye drops and laser therapy to surgical options.",
    content: [
      "Glaucoma is a group of eye conditions that damage the optic nerve, often linked to elevated eye pressure. Because vision loss from glaucoma is irreversible, early diagnosis is essential.",
      "Treatment is personalised to each patient and may include medicated eye drops, laser therapy, or surgery to lower eye pressure and protect your remaining vision.",
    ],
    order: 3,
  },
  {
    title: "Corneal Transplantation",
    slug: "corneal-transplantation",
    category: "surgery",
    excerpt:
      "Corneal transplant procedures to restore vision affected by corneal disease, scarring, or keratoconus.",
    content: [
      "Corneal transplantation replaces damaged or diseased corneal tissue with healthy donor tissue. It can restore vision when the cornea has become clouded or irregular due to disease, injury, or conditions such as keratoconus.",
      "Our team evaluates each case carefully to recommend the most suitable technique, including modern lamellar (partial-thickness) methods where appropriate.",
    ],
    order: 4,
  },
  {
    title: "Strabismus Surgery",
    slug: "strabismus-surgery",
    category: "surgery",
    excerpt:
      "Correction of eye misalignment (crossed eyes) in children and adults to improve vision, depth perception and appearance.",
    content: [
      "Strabismus is a misalignment of the eyes that can affect vision, depth perception and self-confidence. It is common in children but can also develop in adults.",
      "Treatment may involve glasses, vision therapy, or surgery on the eye muscles to realign the eyes. Early treatment in children gives the best results for developing binocular vision.",
    ],
    order: 5,
  },
  {
    title: "Vitrectomy",
    slug: "vitrectomy",
    category: "surgery",
    excerpt:
      "Advanced vitreoretinal surgery for retinal detachment, macular holes, diabetic eye disease and other conditions of the back of the eye.",
    content: [
      "Vitrectomy is a microsurgical procedure that removes the vitreous gel from the middle of the eye to treat conditions affecting the retina, such as retinal detachment, macular holes, epiretinal membranes and complications of diabetic eye disease.",
    ],
    order: 6,
  },
  {
    title: "Vitreoretinal Injections",
    slug: "vitreoretinal-injections",
    category: "surgery",
    excerpt:
      "Intravitreal injections (anti-VEGF) for macular degeneration, diabetic macular oedema and retinal vein occlusion.",
    content: [
      "Intravitreal injections deliver medication directly into the eye to treat retinal conditions such as wet age-related macular degeneration, diabetic macular oedema and retinal vein occlusion.",
      "The procedure takes only a few minutes and is performed under local anaesthetic drops in a sterile setting.",
    ],
    order: 7,
  },
  {
    title: "Excimer Laser (Refractive Surgery)",
    slug: "excimer-laser",
    category: "surgery",
    excerpt:
      "Laser vision correction for short-sightedness, long-sightedness and astigmatism, reduce your dependence on glasses.",
    content: [
      "Excimer laser surgery reshapes the cornea to correct refractive errors such as myopia (short-sightedness), hyperopia (long-sightedness) and astigmatism.",
      "A detailed pre-operative examination determines whether your eyes are suitable for laser correction and which technique fits your needs best.",
    ],
    order: 8,
  },
  {
    title: "Keratoconus Treatment",
    slug: "keratoconus-treatment",
    category: "surgery",
    excerpt:
      "Corneal cross-linking and other treatments to stabilise keratoconus and preserve vision.",
    content: [
      "Keratoconus is a progressive thinning and bulging of the cornea that distorts vision. Corneal cross-linking (CXL) strengthens the corneal tissue and can slow or stop the progression of the disease.",
      "Depending on the stage, treatment options also include special contact lenses, intracorneal ring segments, or corneal transplantation in advanced cases.",
    ],
    order: 9,
  },
  {
    title: "Retinal Diseases",
    slug: "retinal-diseases",
    category: "surgery",
    excerpt:
      "Diagnosis and treatment of diabetic retinopathy, macular degeneration and other retinal conditions.",
    content: [
      "The retina is the light-sensitive tissue at the back of the eye. Conditions such as diabetic retinopathy and age-related macular degeneration require timely diagnosis and ongoing care to protect vision.",
      "Our clinic offers retinal imaging, laser treatment, intravitreal injections and surgical options under one roof.",
    ],
    order: 10,
  },
  {
    title: "Pterygium Surgery",
    slug: "pterygium-surgery",
    category: "surgery",
    excerpt:
      "Removal of pterygium (surfer's eye) with modern graft techniques to reduce recurrence.",
    content: [
      "A pterygium is a benign growth of tissue on the surface of the eye that can cause irritation and, if it grows over the cornea, affect vision. Surgical removal with a conjunctival autograft offers a low recurrence rate.",
    ],
    order: 11,
  },
  {
    title: "Blepharoplasty (Eyelid Surgery)",
    slug: "blepharoplasty",
    category: "oculofacial",
    excerpt:
      "Upper and lower eyelid surgery to refresh the look of your eyes by removing excess skin and fat.",
    content: [
      "Blepharoplasty removes excess skin and fat from the upper or lower eyelids, addressing droopy lids and under-eye bags. Beyond aesthetics, it can also improve the field of vision when sagging upper lids obstruct sight.",
      "As an oculoplastic procedure performed by eye specialists, blepharoplasty at See Well combines aesthetic goals with the safety of the eye as the first priority.",
    ],
    order: 12,
  },
  {
    title: "Ptosis Surgery",
    slug: "ptosis-surgery",
    category: "oculofacial",
    excerpt:
      "Surgical correction of drooping eyelids (ptosis) in children and adults.",
    content: [
      "Ptosis is a drooping of the upper eyelid that can affect appearance and, in severe cases, block vision. In children, untreated ptosis can interfere with normal visual development.",
      "Surgery adjusts or reinforces the muscle that lifts the eyelid, restoring a natural lid position.",
    ],
    order: 13,
  },
  {
    title: "Chalazion Treatment",
    slug: "chalazion-treatment",
    category: "oculofacial",
    excerpt:
      "Treatment and minor surgical removal of chalazia (blocked eyelid glands).",
    content: [
      "A chalazion is a small lump in the eyelid caused by a blocked oil gland. Many resolve with warm compresses and lid hygiene; persistent chalazia can be removed with a short, minor procedure.",
    ],
    order: 14,
  },
  {
    title: "Ectropion & Entropion Repair",
    slug: "ectropion-entropion",
    category: "oculofacial",
    excerpt:
      "Correction of outward-turning (ectropion) or inward-turning (entropion) eyelids.",
    content: [
      "Ectropion (an outward-turning eyelid) and entropion (an inward-turning eyelid) cause irritation, watering and can damage the surface of the eye. Surgical repair restores the natural lid position and protects the cornea.",
    ],
    order: 15,
  },
  {
    title: "Orbital Tumours",
    slug: "orbital-tumours",
    category: "oculofacial",
    excerpt:
      "Evaluation and surgical management of tumours of the orbit (the bone socket of the eye).",
    content: [
      "Oculofacial plastic surgery deals with the management of deformities and abnormalities of the eyelids, the lacrimal (tear) system, the orbit, the bone socket of the eye, and the adjacent facial structures.",
      "Orbital tumours require careful imaging, diagnosis and a surgical plan tailored to the location and nature of the lesion.",
    ],
    order: 16,
  },
  {
    title: "Botox & Filler",
    slug: "botox-and-filler",
    category: "oculofacial",
    excerpt:
      "Non-surgical facial rejuvenation around the eyes with botulinum toxin and dermal fillers, applied by medical specialists.",
    content: [
      "Botulinum toxin and dermal filler treatments soften wrinkles and restore volume around the eyes and face. At See Well these treatments are performed by medical specialists with deep knowledge of the anatomy around the eye.",
    ],
    order: 17,
  },
  {
    title: "Plexr (Plasma Treatment)",
    slug: "plexr",
    category: "oculofacial",
    excerpt:
      "Non-surgical plasma treatment for eyelid lifting and skin rejuvenation without incisions.",
    content: [
      "Plexr uses plasma energy to tighten excess eyelid skin and treat fine wrinkles without surgical incisions. It can be an alternative to surgery for selected patients, with a shorter recovery period.",
    ],
    order: 18,
  },
  {
    title: "Oculofacial Aesthetics",
    slug: "oculofacial-aesthetics",
    category: "oculofacial",
    excerpt:
      "Face and eye aesthetics by specialists, invasive and non-invasive procedures, anti-aging and skin treatments.",
    content: [
      "Oculofacial plastic surgery (also known as ophthalmic plastic and reconstructive surgery) is a specialised field of ophthalmology that manages conditions of the eyelids, tear system, orbit and adjacent facial structures.",
      "Our clinic offers invasive and non-invasive facial aesthetic procedures, anti-aging and preventative treatments, and post-operative care, designed to keep skin healthier and more radiant while always protecting eye health first.",
    ],
    order: 19,
  },
];

const doctors = [
  {
    name: "Dr. Rubin Topi",
    slug: "dr-rubin-topi",
    title: "Ophthalmologist, Chief Physician",
    specialty: "General ophthalmology, cataract & anterior segment surgery",
    order: 1,
    bio: [
      "Dr. Rubin Topi leads the See Well clinic in the centre of Tirana (Blloku), welcoming patients with warm hospitality in a modern environment. With more than 13 years of experience, he provides diagnostic and surgical care in every field of ophthalmology.",
      "Dr. Topi accepts patients for examination from Monday through Saturday.",
    ],
    schedule: {
      title: "Dr. Rubin Topi, weekly schedule",
      entries: [
        { day: "monday" as const, from: "09:00", to: "19:30" },
        { day: "tuesday" as const, from: "09:00", to: "19:30" },
        { day: "wednesday" as const, from: "09:00", to: "19:30" },
        { day: "thursday" as const, from: "09:00", to: "19:30" },
        { day: "friday" as const, from: "09:00", to: "19:30" },
        { day: "saturday" as const, from: "09:00", to: "15:00" },
      ],
    },
  },
  {
    name: "Op. Dr. Şefik Can İpek",
    slug: "op-dr-sefik-can-ipek",
    title: "Ophthalmologist",
    specialty: "Eye surgery",
    order: 3,
    bio: [
      "Op. Dr. Şefik Can İpek is part of the Turkish specialist team at See Well, providing surgical eye care for patients in Tirana.",
    ],
  },
  {
    name: "Sibel Vatansever",
    slug: "sibel-vatansever",
    title: "Assistant",
    specialty: "Patient care",
    order: 4,
    bio: [
      "Sibel Vatansever supports the medical team and assists patients throughout their examinations and treatments at See Well.",
    ],
  },
  {
    name: "Kristiana Pasho",
    slug: "kristiana-pasho",
    title: "Assistant",
    specialty: "Patient care",
    order: 5,
    bio: [
      "Kristiana Pasho supports the medical team and assists patients throughout their examinations and treatments at See Well.",
    ],
  },
  {
    name: "Duygu Dönmez",
    slug: "duygu-donmez",
    title: "Coordinator",
    specialty: "International patient coordination",
    order: 2,
    bio: [
      "Duygu Dönmez coordinates patient services at See Well, including support for international and health-tourism patients.",
    ],
  },
];

const run = async () => {
  const { getPayload } = await import("payload");
  const { default: config } = await import("../payload.config");
  const payload = await getPayload({ config });
  console.log("Seeding See Well content…");

  // --- Services ---
  for (const s of services) {
    const existing = await payload.find({
      collection: "services",
      where: { slug: { equals: s.slug } },
      limit: 1,
    });
    if (existing.totalDocs > 0) {
      console.log(`✓ Service exists, skipping: ${s.slug}`);
      continue;
    }
    await payload.create({
      collection: "services",
      locale: "en",
      data: {
        title: s.title,
        slug: s.slug,
        category: s.category,
        excerpt: s.excerpt,
        content: richText(...s.content),
        order: s.order,
        _status: "published",
        seo: {
          metaTitle: `${s.title} in Tirana, Albania`,
          metaDescription: s.excerpt.slice(0, 160),
        },
      },
    });
    console.log(`+ Service created: ${s.slug}`);
  }

  const { syncServiceLocales } = await import("./locale-sync");
  await syncServiceLocales(payload);

  // --- Doctors (+ schedule for Dr. Topi) ---
  for (const d of doctors) {
    const existing = await payload.find({
      collection: "doctors",
      where: { slug: { equals: d.slug } },
      limit: 1,
    });
    if (existing.totalDocs > 0) {
      await payload.update({
        collection: "doctors",
        id: existing.docs[0].id,
        data: { order: d.order },
      });
      console.log(`✓ Doctor order updated: ${d.slug} → ${d.order}`);
      continue;
    }

    let scheduleId: number | undefined;
    if (d.schedule) {
      const schedule = await payload.create({
        collection: "team-schedule",
        data: d.schedule,
      });
      scheduleId = schedule.id as number;
    }

    await payload.create({
      collection: "doctors",
      locale: "en",
      data: {
        name: d.name,
        slug: d.slug,
        title: d.title,
        specialty: d.specialty,
        bio: richText(...d.bio),
        order: d.order,
        ...(scheduleId ? { schedule: scheduleId } : {}),
        seo: {
          metaTitle: `${d.name} | See Well Eye Clinic, Tirana`,
        },
      },
    });
    console.log(`+ Doctor created: ${d.slug}`);
  }

  const { seedStage4 } = await import("./stage4");
  await seedStage4(payload);

  const { syncAllSeo } = await import("./seo-sync");
  await syncAllSeo(payload);

  const { syncDoctorOrder } = await import("./doctor-sync");
  await syncDoctorOrder(payload);

  console.log(
    "Seed complete. NOTE: photos were not seeded, upload high-resolution photos via Media and link them to doctors/services.",
  );
  process.exit(0);
};

// Top-level await is required: `payload run` exits as soon as module
// evaluation finishes, so a fire-and-forget run() would be killed mid-flight.
try {
  await run();
} catch (err) {
  console.error(err);
  process.exit(1);
}

export {};
