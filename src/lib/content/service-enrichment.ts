/** Practical patient info shown on service detail pages (all locales). */
export type ServiceEnrichment = {
  procedureDuration: string;
  recoveryTime: string;
  candidacy: string;
};

export const SERVICE_ENRICHMENT_EN: Record<string, ServiceEnrichment> = {
  "examination-and-tests": {
    procedureDuration: "45–90 minutes for a full examination",
    recoveryTime: "No recovery; results discussed same day",
    candidacy:
      "Anyone with vision changes, eye discomfort, diabetes, family history of glaucoma, or due for a routine eye check.",
  },
  "cataract-surgery": {
    procedureDuration: "15–30 minutes per eye",
    recoveryTime: "Most patients resume normal activities within 1–2 weeks",
    candidacy:
      "Adults whose cataract affects daily vision; suitability and lens type are confirmed at consultation.",
  },
  "glaucoma-treatment": {
    procedureDuration: "Consultation 30–45 min; laser or surgery varies",
    recoveryTime: "Eye drops: no downtime; laser: 1–2 days; surgery: 1–2 weeks",
    candidacy:
      "Patients with elevated eye pressure, optic nerve changes, or a family history of glaucoma.",
  },
  "corneal-transplantation": {
    procedureDuration: "1–2 hours depending on technique",
    recoveryTime: "Visual improvement over weeks to months; follow-up is long-term",
    candidacy:
      "Corneal scarring, keratoconus advanced stages, or failed prior treatments when less invasive options are insufficient.",
  },
  "strabismus-surgery": {
    procedureDuration: "45–90 minutes",
    recoveryTime: "Return to school/work in about 1 week; full alignment assessment over weeks",
    candidacy:
      "Children and adults with persistent eye misalignment when glasses or therapy alone are not enough.",
  },
  vitrectomy: {
    procedureDuration: "1–3 hours",
    recoveryTime: "2–6 weeks with posture restrictions as advised",
    candidacy:
      "Retinal detachment, macular hole, epiretinal membrane, or diabetic complications affecting the retina.",
  },
  "vitreoretinal-injections": {
    procedureDuration: "10–15 minutes",
    recoveryTime: "Same day; mild irritation for 24–48 hours",
    candidacy:
      "Wet macular degeneration, diabetic macular oedema, or retinal vein occlusion when medical treatment is indicated.",
  },
  "excimer-laser": {
    procedureDuration: "10–20 minutes for both eyes",
    recoveryTime: "Most return to work within 2–5 days",
    candidacy:
      "Stable prescription, adequate corneal thickness, and healthy eyes confirmed by detailed pre-operative testing.",
  },
  "keratoconus-treatment": {
    procedureDuration: "Cross-linking: about 1 hour per eye",
    recoveryTime: "Several days of light sensitivity; vision stabilises over weeks",
    candidacy:
      "Progressive keratoconus or corneal ectasia when strengthening the cornea can preserve vision.",
  },
  "retinal-diseases": {
    procedureDuration: "Visit length varies; imaging same day",
    recoveryTime: "Depends on treatment (injections, laser, or surgery)",
    candidacy:
      "Diabetic retinopathy, macular degeneration, retinal tears, or unexplained vision loss requiring retinal assessment.",
  },
  "pterygium-surgery": {
    procedureDuration: "30–45 minutes",
    recoveryTime: "1–2 weeks with eye drops and sun protection",
    candidacy:
      "Irritating or growing pterygium affecting comfort or vision despite conservative care.",
  },
  blepharoplasty: {
    procedureDuration: "45–90 minutes",
    recoveryTime: "Swelling and bruising improve over 1–2 weeks",
    candidacy:
      "Excess upper or lower eyelid skin or bags when medically appropriate and eye health allows surgery.",
  },
  "ptosis-surgery": {
    procedureDuration: "45–60 minutes",
    recoveryTime: "About 1–2 weeks; children may need closer follow-up",
    candidacy:
      "Drooping upper eyelid blocking vision or affecting appearance in children or adults.",
  },
  "chalazion-treatment": {
    procedureDuration: "10–20 minutes if minor procedure needed",
    recoveryTime: "1–3 days after in-office removal",
    candidacy:
      "Persistent chalazion despite warm compresses and lid hygiene for several weeks.",
  },
  "ectropion-entropion": {
    procedureDuration: "45–60 minutes",
    recoveryTime: "1–2 weeks with suture care as advised",
    candidacy:
      "Outward- or inward-turning eyelid causing irritation, watering, or corneal exposure.",
  },
  "orbital-tumours": {
    procedureDuration: "Varies with case complexity",
    recoveryTime: "Individualised; imaging and follow-up are essential",
    candidacy:
      "Orbital mass, proptosis, or suspected tumour after clinical examination and imaging review.",
  },
  "botox-and-filler": {
    procedureDuration: "15–30 minutes",
    recoveryTime: "Minimal; avoid rubbing the area for 24 hours",
    candidacy:
      "Healthy adults seeking non-surgical rejuvenation around the eyes; not suitable during pregnancy or active infection.",
  },
  plexr: {
    procedureDuration: "30–45 minutes per session",
    recoveryTime: "Crusts heal in 5–7 days; multiple sessions may be planned",
    candidacy:
      "Mild to moderate excess upper eyelid skin when surgery is not preferred and expectations are realistic.",
  },
  "oculofacial-aesthetics": {
    procedureDuration: "Depends on chosen procedure",
    recoveryTime: "From same-day for non-invasive to 1–2 weeks for surgery",
    candidacy:
      "Patients seeking eyelid, tear-system, or periocular aesthetic or reconstructive care with healthy eyes.",
  },
};
