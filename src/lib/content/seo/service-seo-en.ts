import type { SeoBundle } from "./types";

function svc(
  metaTitle: string,
  metaDescription: string,
  focusKeyphrase: string,
  aeoSummary: string,
  faq: [string, string][],
): SeoBundle {
  return {
    metaTitle,
    metaDescription,
    focusKeyphrase,
    aeoSummary,
    faqItems: faq.map(([question, answer]) => ({ question, answer })),
  };
}

export const SERVICE_SEO_EN: Record<string, SeoBundle> = {
  "examination-and-tests": svc(
    "Eye Examination & Tests in Tirana | See Well",
    "Full eye exams and advanced diagnostic tests at See Well in Blloku, Tirana. Same-day results and treatment planning with experienced ophthalmologists.",
    "eye examination Tirana",
    "See Well in Tirana offers comprehensive eye examinations and diagnostic testing with modern equipment, Monday–Saturday in central Blloku.",
    [
      [
        "How long does a full eye examination take at See Well?",
        "Most comprehensive exams take 45–90 minutes. Many tests are completed in one visit and results are discussed the same day.",
      ],
      [
        "Do I need a referral for an eye test in Tirana?",
        "No referral is required. Book by phone or online to visit See Well in Blloku, Tirana.",
      ],
    ],
  ),
  "cataract-surgery": svc(
    "Cataract Surgery in Tirana | See Well Eye Clinic",
    "Modern phacoemulsification cataract surgery with premium IOL options at See Well, Blloku, Tirana. Experienced surgeons and clear recovery guidance.",
    "cataract surgery Tirana",
    "See Well performs modern cataract surgery in Tirana using phacoemulsification and premium intraocular lenses, with consultations in central Blloku.",
    [
      [
        "How long does cataract surgery take at See Well?",
        "The procedure typically takes 15–30 minutes per eye under local anaesthesia, with most patients home the same day.",
      ],
      [
        "Can international patients have cataract surgery in Tirana?",
        "Yes. See Well coordinates consultations and scheduling for patients travelling to Albania for eye surgery.",
      ],
    ],
  ),
  "glaucoma-treatment": svc(
    "Glaucoma Treatment in Tirana | See Well",
    "Early glaucoma diagnosis and personalised treatment — drops, laser or surgery — at See Well Eye Clinic in Blloku, Tirana.",
    "glaucoma treatment Tirana",
    "See Well in Tirana provides glaucoma screening, pressure monitoring, and treatments including medication, laser, and surgery to protect vision.",
    [
      [
        "Can glaucoma be cured at See Well?",
        "Glaucoma cannot be reversed, but early treatment at See Well can slow progression and protect remaining vision.",
      ],
      [
        "How is glaucoma diagnosed in Tirana?",
        "Diagnosis includes eye pressure measurement, optic nerve assessment, and visual field testing during a comprehensive exam.",
      ],
    ],
  ),
  "corneal-transplantation": svc(
    "Corneal Transplant in Tirana | See Well",
    "Corneal transplantation for scarring, disease and keratoconus at See Well Eye Clinic, Tirana. Specialist evaluation and modern techniques.",
    "corneal transplant Tirana",
    "See Well in Tirana offers corneal transplant evaluation and surgery, including lamellar techniques when appropriate, for patients with corneal disease.",
    [
      [
        "Who needs a corneal transplant?",
        "Patients with corneal scarring, advanced keratoconus, or corneal disease affecting vision may be candidates after specialist assessment.",
      ],
      [
        "Is corneal transplant available for international patients?",
        "Yes. See Well supports international patients with pre-visit assessment and coordinated surgical planning in Tirana.",
      ],
    ],
  ),
  "strabismus-surgery": svc(
    "Strabismus Surgery in Tirana | See Well",
    "Strabismus (crossed eyes) treatment for children and adults at See Well, Tirana. Glasses, therapy or muscle surgery to improve alignment.",
    "strabismus surgery Tirana",
    "See Well treats strabismus in Tirana with glasses, vision therapy, or eye muscle surgery to improve alignment, depth perception, and appearance.",
    [
      [
        "At what age can strabismus be treated?",
        "Children should be assessed early; adults can also be treated. See Well evaluates each case individually.",
      ],
      [
        "Does strabismus surgery require hospital stay?",
        "Most strabismus procedures are day-case surgery with recovery guidance provided by the See Well team.",
      ],
    ],
  ),
  vitrectomy: svc(
    "Vitrectomy in Tirana | See Well Eye Clinic",
    "Vitrectomy for retinal detachment, macular holes and diabetic eye disease at See Well in Blloku, Tirana. Advanced vitreoretinal surgery.",
    "vitrectomy Tirana",
    "See Well in Tirana performs vitrectomy microsurgery for retinal detachment, macular holes, epiretinal membranes, and diabetic eye complications.",
    [
      [
        "What conditions does vitrectomy treat?",
        "Vitrectomy treats retinal detachment, macular holes, vitreous haemorrhage, and complications of diabetic retinopathy.",
      ],
      [
        "How long is recovery after vitrectomy?",
        "Recovery varies by condition; your surgeon at See Well explains positioning, follow-up visits, and expected timeline.",
      ],
    ],
  ),
  "vitreoretinal-injections": svc(
    "Eye Injections in Tirana | See Well",
    "Intravitreal anti-VEGF injections for macular degeneration and diabetic eye disease at See Well Eye Clinic, Tirana.",
    "eye injection Tirana",
    "See Well provides intravitreal injections in Tirana for wet AMD, diabetic macular oedema, and retinal vein occlusion under specialist care.",
    [
      [
        "How long does an eye injection take?",
        "The injection itself takes a few minutes under anaesthetic drops in a sterile setting at See Well.",
      ],
      [
        "How often are retinal injections needed?",
        "Frequency depends on your condition; your ophthalmologist at See Well creates a personalised treatment schedule.",
      ],
    ],
  ),
  "excimer-laser": svc(
    "Laser Eye Surgery in Tirana | See Well",
    "Excimer laser vision correction for myopia, hyperopia and astigmatism at See Well, Blloku, Tirana. Detailed suitability assessment.",
    "laser eye surgery Tirana",
    "See Well in Tirana offers excimer laser refractive surgery after thorough pre-operative testing to determine candidacy and technique.",
    [
      [
        "Am I eligible for laser eye surgery?",
        "Eligibility depends on corneal thickness, prescription stability, and eye health — confirmed at a See Well pre-operative exam.",
      ],
      [
        "How soon can I return to work after laser surgery?",
        "Many patients resume normal activities within a few days; your surgeon provides individual recovery instructions.",
      ],
    ],
  ),
  "keratoconus-treatment": svc(
    "Keratoconus Treatment in Tirana | See Well",
    "Keratoconus care including corneal cross-linking at See Well Eye Clinic, Tirana. Stabilise progression and preserve vision.",
    "keratoconus treatment Tirana",
    "See Well treats keratoconus in Tirana with cross-linking, contact lens options, and advanced surgical care when needed.",
    [
      [
        "What is corneal cross-linking?",
        "Cross-linking strengthens the cornea to slow keratoconus progression and is offered at See Well after specialist assessment.",
      ],
      [
        "Can keratoconus be treated without transplant?",
        "Many patients are managed with cross-linking and specialised lenses; surgery is considered when appropriate.",
      ],
    ],
  ),
  "retinal-diseases": svc(
    "Retinal Disease Treatment in Tirana | See Well",
    "Diagnosis and care for diabetic retinopathy, macular degeneration and retinal conditions at See Well in Blloku, Tirana.",
    "retinal disease treatment Tirana",
    "See Well in Tirana provides retinal imaging, injections, laser, and surgery for diabetic retinopathy, AMD, and other retinal diseases.",
    [
      [
        "Why are regular retinal checks important?",
        "Early detection of diabetic or age-related retinal disease helps protect vision before irreversible damage occurs.",
      ],
      [
        "What retinal treatments are available at See Well?",
        "Imaging, intravitreal injections, laser therapy, and vitreoretinal surgery are available under one clinic in Tirana.",
      ],
    ],
  ),
  "pterygium-surgery": svc(
    "Pterygium Surgery in Tirana | See Well",
    "Pterygium removal with graft techniques at See Well Eye Clinic, Tirana. Relieve irritation and protect corneal vision.",
    "pterygium surgery Tirana",
    "See Well performs pterygium surgery in Tirana using modern graft methods to reduce recurrence and restore comfort and clarity.",
    [
      [
        "When should a pterygium be removed?",
        "Surgery is considered when a pterygium causes persistent irritation or grows over the cornea affecting vision.",
      ],
      [
        "Is pterygium surgery a day procedure?",
        "Yes. It is typically performed as day surgery with post-operative care instructions from See Well.",
      ],
    ],
  ),
  blepharoplasty: svc(
    "Blepharoplasty in Tirana | See Well",
    "Upper and lower eyelid surgery (blepharoplasty) by oculoplastic specialists at See Well, Blloku, Tirana. Functional and aesthetic goals.",
    "blepharoplasty Tirana",
    "See Well offers blepharoplasty in Tirana performed by eye specialists who prioritise eyelid function and natural-looking results.",
    [
      [
        "Can blepharoplasty improve vision?",
        "Upper blepharoplasty can expand the visual field when drooping lids obstruct sight, in addition to cosmetic refresh.",
      ],
      [
        "Who performs eyelid surgery at See Well?",
        "Oculoplastic procedures are performed by ophthalmic specialists with expertise in periocular anatomy.",
      ],
    ],
  ),
  "ptosis-surgery": svc(
    "Ptosis Surgery in Tirana | See Well",
    "Surgical correction of drooping eyelids (ptosis) for children and adults at See Well Eye Clinic, Tirana.",
    "ptosis surgery Tirana",
    "See Well corrects ptosis in Tirana by adjusting the eyelid lifting mechanism, restoring appearance and clear vision when lids block sight.",
    [
      [
        "Why treat ptosis in children early?",
        "Untreated childhood ptosis can interfere with visual development; See Well assesses paediatric and adult cases.",
      ],
      [
        "Is ptosis surgery performed under general anaesthesia?",
        "Anaesthesia depends on age and case complexity; your surgeon explains the safest option at consultation.",
      ],
    ],
  ),
  "chalazion-treatment": svc(
    "Chalazion Treatment in Tirana | See Well",
    "Chalazion care and minor eyelid procedures at See Well in Blloku, Tirana. Warm compresses or quick removal when needed.",
    "chalazion treatment Tirana",
    "See Well treats chalazia in Tirana with conservative care or minor surgical removal for persistent blocked eyelid glands.",
    [
      [
        "Will a chalazion go away on its own?",
        "Many resolve with warm compresses and lid hygiene; persistent lumps can be removed in a short procedure at See Well.",
      ],
      [
        "Is chalazion removal painful?",
        "The minor procedure uses local anaesthesia and patients receive simple aftercare instructions.",
      ],
    ],
  ),
  "ectropion-entropion": svc(
    "Ectropion & Entropion Repair in Tirana | See Well",
    "Eyelid malposition surgery (ectropion and entropion) at See Well Eye Clinic, Tirana. Protect the cornea and relieve irritation.",
    "eyelid malposition surgery Tirana",
    "See Well repairs ectropion and entropion in Tirana to restore eyelid position, reduce watering, and protect the eye surface.",
    [
      [
        "What is the difference between ectropion and entropion?",
        "Ectropion turns the lid outward; entropion turns it inward so lashes irritate the eye. Both are treated surgically at See Well.",
      ],
      [
        "How soon can I drive after eyelid repair?",
        "Driving depends on healing and vision comfort; your surgeon advises based on your individual recovery.",
      ],
    ],
  ),
  "orbital-tumours": svc(
    "Orbital Tumour Care in Tirana | See Well",
    "Evaluation and surgical management of orbital tumours at See Well, Tirana. Oculoplastic expertise and tailored treatment plans.",
    "orbital tumour treatment Tirana",
    "See Well provides orbital tumour assessment and oculoplastic surgical planning in Tirana with imaging-guided care.",
    [
      [
        "How are orbital tumours diagnosed?",
        "Diagnosis involves clinical examination and imaging; See Well coordinates evaluation before recommending surgery.",
      ],
      [
        "Are orbital procedures performed at See Well?",
        "See Well's oculoplastic team manages selected orbital conditions with hospital coordination when required.",
      ],
    ],
  ),
  "botox-and-filler": svc(
    "Botox & Filler Around the Eyes | See Well, Tirana",
    "Medical-grade botox and dermal fillers for periocular rejuvenation at See Well, Blloku, Tirana. Safe anatomy-led treatment.",
    "botox eye area Tirana",
    "See Well applies botox and fillers around the eyes in Tirana, performed by specialists who understand periocular anatomy and eye safety.",
    [
      [
        "Are botox treatments safe near the eyes?",
        "When performed by eye specialists at See Well, treatment is planned to minimise risk to vision and eye comfort.",
      ],
      [
        "How long do filler results last?",
        "Duration varies by product and area; your clinician explains expected longevity at consultation.",
      ],
    ],
  ),
  plexr: svc(
    "Plexr Plasma Eyelid Treatment | See Well, Tirana",
    "Non-surgical Plexr plasma treatment for eyelid tightening and skin rejuvenation at See Well Eye Clinic, Tirana.",
    "plexr eyelid treatment Tirana",
    "See Well offers Plexr plasma treatment in Tirana as a non-incision option for selected patients seeking eyelid tightening.",
    [
      [
        "What is Plexr treatment?",
        "Plexr uses controlled plasma energy to tighten excess eyelid skin without traditional surgical incisions.",
      ],
      [
        "Who is a good candidate for Plexr?",
        "Suitability depends on skin laxity and eye health; See Well assesses whether Plexr or surgery is more appropriate.",
      ],
    ],
  ),
  "oculofacial-aesthetics": svc(
    "Oculofacial Aesthetics in Tirana | See Well",
    "Eyelid and periocular aesthetics — surgical and non-surgical — by ophthalmic specialists at See Well, Blloku, Tirana.",
    "oculofacial aesthetics Tirana",
    "See Well combines oculoplastic surgery and aesthetic treatments in Tirana, always prioritising eye health alongside natural results.",
    [
      [
        "Why choose an eye clinic for facial aesthetics?",
        "Ophthalmic specialists understand eyelid and orbital anatomy, reducing risk around the eyes compared to general injectors.",
      ],
      [
        "What oculofacial treatments are offered?",
        "Blepharoplasty, ptosis repair, botox, fillers, Plexr, and related periocular procedures at See Well in Tirana.",
      ],
    ],
  ),
};
