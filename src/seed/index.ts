/**
 * Dev/demo seed script for Load Guard Solutions.
 *
 * Only seeds content that is safe to invent (generic industry-education blog
 * posts). Deliberately does NOT seed: Settings (real contact/export facts must
 * come from the client, never estimated), Products (already seeded with
 * placeholder specs, see project notes), or Companies/Contacts/Deals/Activities
 * (live CRM data — seeding fake demo records into a real CRM would be wrong).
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

type BlogSeed = {
  title: string;
  slug: string;
  category: "industry-news" | "guides" | "case-studies" | "company-news";
  publishedAt: string;
  body: string[];
  metaDescription: string;
};

const blogPosts: BlogSeed[] = [
  {
    title: "How Inflatable Dunnage Bags Prevent Cargo Damage in Transit",
    slug: "how-inflatable-dunnage-bags-prevent-cargo-damage",
    category: "guides",
    publishedAt: "2026-01-15",
    metaDescription:
      "How inflatable dunnage bags fill void space and absorb shock to keep palletized and loose cargo from shifting during road, rail, and sea transport.",
    body: [
      "Cargo shifting inside a container or trailer is one of the most common causes of freight damage claims. Inflatable dunnage bags address this by filling the void space between cargo units and the container wall, absorbing shock and vibration during transit.",
      "A dunnage bag is placed in the gap between stacked pallets, drums, or crates, then inflated with a standard air compressor or hand pump until it fills the void snugly. Once inflated, the bag acts as a cushion that resists movement in all directions, not just side to side.",
      "The right bag size and pressure rating depend on the void dimensions, the weight of the cargo being braced, and the mode of transport. Oversizing a bag for the void can put unnecessary pressure on the container wall, while undersizing leaves room for the cargo to shift, so accurate void measurement before ordering matters.",
      "Compared to wooden blocking and bracing, inflatable dunnage bags are faster to install, lighter to ship, and don't require specialized carpentry on-site — a meaningful advantage for exporters loading containers under time pressure.",
    ],
  },
  {
    title: "Choosing the Right Dunnage Bag Size for Your Container",
    slug: "choosing-the-right-dunnage-bag-size",
    category: "guides",
    publishedAt: "2026-02-10",
    metaDescription:
      "How to measure void space and match it to the correct dunnage bag dimensions, ply count, and pressure rating before placing an export order.",
    body: [
      "Selecting a dunnage bag starts with measuring the actual void — the gap that needs to be filled between cargo, not the container's overall internal dimensions. A bag that's a close match to the void performs far better than one that's simply 'large enough'.",
      "Bag construction also matters: single-ply bags are generally suited to lighter, low-pressure gaps, while multi-ply kraft paper or woven polypropylene bags are built for higher pressure ratings and heavier cargo loads. Reviewing the pressure rating alongside the cargo weight per bag avoids both under- and over-specifying.",
      "For repeat shipments of similar cargo, standardizing on one or two bag sizes across a shipping lane simplifies inventory and training for the loading crew, and reduces the chance of the wrong bag being grabbed under time pressure.",
      "When in doubt, sharing container photos, cargo weight, and void measurements with your dunnage bag supplier before ordering is the fastest way to confirm the right spec for a specific lane.",
    ],
  },
  {
    title: "Incoterms 101: What Exporters Need to Know Before Shipping",
    slug: "incoterms-101-for-exporters",
    category: "guides",
    publishedAt: "2026-03-05",
    metaDescription:
      "A plain-language introduction to the most commonly used Incoterms — EXW, FOB, CIF, and DDP — and what changes for the buyer and seller under each.",
    body: [
      "Incoterms define exactly where responsibility for cost, risk, and logistics shifts from seller to buyer during an international shipment. Getting this wrong on a quote can turn an otherwise profitable order into a loss, so it's worth understanding the handful of terms used most often in container freight.",
      "Under EXW (Ex Works), the buyer takes on responsibility from the seller's factory door onward, including export clearance — it puts the least logistics burden on the seller but the most on the buyer.",
      "FOB (Free On Board) shifts responsibility to the buyer once goods are loaded onto the vessel at the origin port, making the seller responsible for domestic transport and export clearance up to that point.",
      "CIF (Cost, Insurance and Freight) goes a step further: the seller also arranges and pays for main carriage and insurance to the destination port, though risk still transfers once goods are on board.",
      "DDP (Delivered Duty Paid) puts nearly all responsibility, including destination-country import duties, on the seller — it's the most convenient term for the buyer, and should be quoted accordingly.",
      "Always confirm which Incoterm a quote is based on in writing before production starts; it directly affects the final landed cost on both sides.",
    ],
  },
  {
    title: "Kraft Paper vs Woven PP Dunnage Bags: Which One Fits Your Cargo?",
    slug: "kraft-paper-vs-woven-pp-dunnage-bags",
    category: "guides",
    publishedAt: "2026-04-02",
    metaDescription:
      "Comparing multi-ply kraft paper and woven polypropylene dunnage bags across durability, moisture exposure, and typical use cases.",
    body: [
      "The two most common dunnage bag materials are multi-ply kraft paper and woven polypropylene (PP), and each fits a different set of shipping conditions.",
      "Kraft paper bags are cost-effective and perform well for single-use, dry-environment shipments — general dry goods, packaged food-grade products, and palletized cartons moving by rail or road over shorter distances.",
      "Woven PP bags are more resistant to moisture, punctures, and rough handling, making them the better fit for ocean freight, longer transit times, and cargo with sharper edges or higher pressure requirements.",
      "Neither option is universally 'better' — the right choice comes down to the cargo type, transit duration, handling conditions, and whether the bag needs to survive multiple legs of a multimodal journey. A quick way to decide: if the shipment spends meaningful time exposed to sea air or humidity, woven PP is usually the safer default.",
    ],
  },
];

async function run() {
  const { getPayload } = await import("payload");
  const config = (await import("@/payload.config")).default;
  const payload = await getPayload({ config });

  for (const post of blogPosts) {
    const existing = await payload.find({
      collection: "blog-posts",
      where: { slug: { equals: post.slug } },
      limit: 1,
    });
    if (existing.docs.length > 0) {
      console.log(`= Blog post already exists, skipping: ${post.slug}`);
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
        content: richText(...post.body),
        authorName: "Load Guard Solutions",
        _status: "published",
        seo: {
          metaTitle: post.title,
          metaDescription: post.metaDescription,
        },
      },
    });
    console.log(`+ Blog post created: ${post.slug}`);
  }

  console.log("Seed complete.");
  process.exit(0);
}

try {
  await run();
} catch (err) {
  console.error(err);
  process.exit(1);
}

export {};
