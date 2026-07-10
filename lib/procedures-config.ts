/* ============================================================
   PROCEDURE DATA — drives the Featured Procedures cards AND
   per-procedure landing-page variants (see VARIANT TEMPLATE
   at the bottom + app/page.tsx comments).

   IMPORTANT: procedure names live HERE and render on the page,
   but they must NEVER be sent to ad platforms (Meta/Google).
   The tracking layer is procedure-blind by design.
   ============================================================ */

export type ProcedureCategory = "face" | "breast" | "body" | "men";

export interface Procedure {
  /** stable slug — also the future variant route, e.g. /rhinoplasty */
  slug: string;
  name: string;
  category: ProcedureCategory;
  /** benefit-led blurb for the card */
  blurb: string;
  /** gallery filter this procedure maps to */
  galleryFilter: "Face" | "Breast" | "Body";
  /** card gradient fallback class when no image is supplied */
  gradientClass: string;
  /** option label shown in the lead form <select> */
  formLabel: string;
  /** highlights the card as Dr. Kalsow's signature/leader procedure */
  featured?: boolean;
  /** small badge shown on a featured card, e.g. "Dr. Kalsow's Specialty" */
  badge?: string;
}

/** Full taxonomy grouped exactly as the practice organizes it. */
export const procedureGroups: Record<ProcedureCategory, { title: string; items: string[] }> = {
  body: {
    title: "Body",
    items: [
      "Awake Liposuction",
      "Liposuction",
      "Lipo 360 + BBL",
      "Skinny BBL",
      "Tummy Tuck (Abdominoplasty)",
      "Mommy Makeover",
      "Arm Lift (Brachioplasty)",
      "Neck/Chin Liposuction",
    ],
  },
  face: {
    title: "Face",
    items: [
      "Rhinoplasty",
      "Facelift",
      "Blepharoplasty",
      "Lip Augmentation",
      "Under-Eye Filler",
      "Buccal Fat Removal",
      "Hair Transplant",
    ],
  },
  breast: {
    title: "Breast",
    items: [
      "Breast Augmentation",
      "Breast Lift",
      "Breast Reduction",
      "Awake Fat Transfer to Breast",
      "Breast Reconstruction",
    ],
  },
  men: {
    title: "For Men",
    items: ["Gynecomastia", "Rhinoplasty", "Blepharoplasty", "Liposuction", "Hair Transplant"],
  },
};

/** Dr. Kalsow's signature/leader procedure — rendered as a highlighted
 *  block ABOVE the featured grid (not one of the 6 cards). */
export const signatureProcedure: Procedure = {
  slug: "awake-liposuction",
  name: "Awake Liposuction",
  category: "body",
  blurb:
    "Body contouring under local anesthesia — no general anesthesia, less downtime, and you're awake and comfortable throughout. Dr. Kalsow is a recognized leader in awake liposuction in New York City.",
  galleryFilter: "Body",
  gradientClass: "procedure-card-grad-3",
  formLabel: "Awake Liposuction",
  featured: true,
  badge: "Dr. Kalsow's Specialty",
};

/** The 6 featured on the main LP (highest search volume + value). */
export const featuredProcedures: Procedure[] = [
  {
    slug: "rhinoplasty",
    name: "Rhinoplasty",
    category: "face",
    blurb:
      "Refine the shape and proportion of your nose for a balanced, natural profile, without losing what makes you, you.",
    galleryFilter: "Face",
    gradientClass: "procedure-card-grad-1",
    formLabel: "Rhinoplasty",
  },
  {
    slug: "breast-augmentation",
    name: "Breast Augmentation",
    category: "breast",
    blurb:
      "Enhance shape, volume, and symmetry with results tailored to your frame and your goals, beautifully proportionate.",
    galleryFilter: "Breast",
    gradientClass: "procedure-card-grad-2",
    formLabel: "Breast Augmentation",
  },
  {
    slug: "lipo-360-bbl",
    name: "Lipo 360 + BBL",
    category: "body",
    blurb:
      "Sculpt the waistline 360° and restore curves with your own fat for a snatched, natural silhouette.",
    galleryFilter: "Body",
    gradientClass: "procedure-card-grad-3",
    formLabel: "Lipo 360 + BBL",
  },
  {
    slug: "mommy-makeover",
    name: "Mommy Makeover",
    category: "body",
    blurb:
      "A personalized combination of breast and abdomen procedures to restore your pre-pregnancy shape and your confidence.",
    galleryFilter: "Body",
    gradientClass: "procedure-card-grad-1",
    formLabel: "Mommy Makeover",
  },
  {
    slug: "facelift",
    name: "Facelift",
    category: "face",
    blurb:
      "Turn back the clock with natural, refreshed results, never overdone. Look like yourself, years younger.",
    galleryFilter: "Face",
    gradientClass: "procedure-card-grad-2",
    formLabel: "Facelift",
  },
  {
    slug: "tummy-tuck",
    name: "Tummy Tuck",
    category: "body",
    blurb:
      "Flatten and firm the abdomen by removing excess skin and tightening muscle for a smooth, toned midsection.",
    galleryFilter: "Body",
    gradientClass: "procedure-card-grad-3",
    formLabel: "Tummy Tuck (Abdominoplasty)",
  },
];

/** Flat list of every form-select option, built from the full taxonomy. */
export const procedureSelectOptions: string[] = Array.from(
  new Set([
    ...featuredProcedures.map((p) => p.formLabel),
    ...Object.values(procedureGroups).flatMap((g) => g.items),
    "Other / Not sure yet",
  ]),
);

/* ============================================================
   // VARIANT TEMPLATE — per-procedure landing page
   // ------------------------------------------------------------
   // To spin up an intent-matched LP (e.g. /rhinoplasty), create
   // app/(variants)/[slug]/page.tsx and render the SAME sections
   // with these swaps, sourced from this config:
   //
   //   const p = featuredProcedures.find(x => x.slug === params.slug)!;
   //   <Hero
   //     headline={`${p.name} in New York City`}    // swap hero copy
   //     sub={p.blurb}
   //     defaultProcedure={p.formLabel}              // pre-select in form
   //   />
   //   <ResultsGallery defaultFilter={p.galleryFilter} />   // pre-filter proof
   //   <FeaturedProcedures exclude={p.slug} />              // cross-sell others
   //   <Faq /> // optionally swap in procedure-specific Q&A
   //
   // The conversion + tracking layer stays IDENTICAL across variants.
   // The Meta CAPI payload must remain procedure-free regardless of
   // which variant fired it — do not pass p.name/p.slug to tracking.
   ============================================================ */
