// The shared treatment taxonomy (founder brief, 19 Dec, item 4).
//
// One list of parent categories, with stable ids, used by every form, the
// homepage category tiles, the example opportunities and the proposed
// database (docs/data-architecture/treatment-taxonomy.md). Rules:
//
// - Ids are permanent. Labels can be reworded; ids never change or get
//   reused, because submissions and (later) database rows store the id.
// - Subcategories are optional everywhere. Registration only ever asks for
//   parent categories, so sign-up stays quick; subcategories exist for
//   listings, provider requirements and later, optional preference detail.
// - New subcategories can be added freely. A new parent category needs the
//   founder's sign-off, because it changes what every form shows.
// - No prescription-only medicine is named in any label, here or anywhere
//   public. Aesthetics subcategories describe treatment types, not products.
// - Historical values (the older Hair/Beauty/SPMU/... lists) map onto these
//   ids through `legacyCategoryMap` below. Old submissions are never
//   rewritten; the map is applied when they're read or imported.

export const TAXONOMY_VERSION = "2026-12-19";

export type CategoryId =
  | "hair_barbering"
  | "skincare_facials"
  | "makeup"
  | "nails"
  | "lashes_brows"
  | "aesthetics"
  | "permanent_makeup"
  | "massage_body"
  | "other_beauty_wellness";

export type Subcategory = { id: string; label: string };

// Which part of the business a category belongs to. Every current category
// is beauty or wellness. "allied_health" is reserved for a possible future
// expansion (physiotherapy, podiatry and similar), which is a proposal only
// (docs/proposals/wellness-allied-health-expansion.md) and needs founder
// approval plus the regulatory work listed there before any category uses
// it. Kept on each category so forms, analytics and the database can filter
// or gate by domain without a redesign.
export type CategoryDomain = "beauty" | "wellness" | "allied_health";

export type TreatmentCategory = {
  id: CategoryId;
  label: string;
  // Consumer-facing one-liner for the homepage category explorer. Describes
  // the kind of opportunity, never availability: nothing here is live.
  summary: string;
  // Who typically offers this kind of opportunity. Plain description, not a
  // claim that any named provider is involved.
  typicalProviders: string;
  domain: CategoryDomain;
  subcategories: Subcategory[];
};

export const treatmentCategories: TreatmentCategory[] = [
  {
    id: "hair_barbering",
    label: "Hair and barbering",
    summary: "Cuts, colour, styling, braids and barbering, from students and qualified stylists building skills and portfolios.",
    typicalProviders: "Hair academies, salons, barbers and independent stylists",
    domain: "beauty",
    subcategories: [
      { id: "cut_style", label: "Cut and style" },
      { id: "colour", label: "Colour" },
      { id: "braids_protective", label: "Braids and protective styles" },
      { id: "barbering", label: "Barbering" },
      { id: "extensions", label: "Extensions" },
      { id: "hair_treatments", label: "Hair and scalp treatments" },
    ],
  },
  {
    id: "skincare_facials",
    label: "Skincare and facials",
    summary: "Facials, peels and skin treatments, usually with a consultation first.",
    typicalProviders: "Beauty schools, skin clinics, therapists and estheticians",
    domain: "beauty",
    subcategories: [
      { id: "facials", label: "Facials" },
      { id: "chemical_peels", label: "Chemical peels" },
      { id: "dermaplaning", label: "Dermaplaning" },
      { id: "skin_devices", label: "Device-based skin treatments" },
    ],
  },
  {
    id: "makeup",
    label: "Makeup",
    summary: "Bridal, editorial and everyday looks for artists building their portfolios.",
    typicalProviders: "Makeup academies and makeup artists",
    domain: "beauty",
    subcategories: [
      { id: "bridal", label: "Bridal" },
      { id: "editorial", label: "Editorial and photoshoot" },
      { id: "special_occasion", label: "Special occasion" },
    ],
  },
  {
    id: "nails",
    label: "Nails",
    summary: "Manicures, pedicures, gels and nail art from technicians in training or newly qualified.",
    typicalProviders: "Nail schools, salons and nail technicians",
    domain: "beauty",
    subcategories: [
      { id: "manicure_pedicure", label: "Manicure and pedicure" },
      { id: "gel_biab", label: "Gel and builder gel" },
      { id: "extensions", label: "Nail extensions" },
      { id: "nail_art", label: "Nail art" },
    ],
  },
  {
    id: "lashes_brows",
    label: "Lashes and brows",
    summary: "Lash lifts, extensions, tints and brow shaping, often with a patch test first (a small test for any reaction).",
    typicalProviders: "Lash and brow academies and technicians",
    domain: "beauty",
    subcategories: [
      { id: "lash_lift_tint", label: "Lash lift and tint" },
      { id: "lash_extensions", label: "Lash extensions" },
      { id: "brow_shaping", label: "Brow shaping and lamination" },
    ],
  },
  {
    id: "aesthetics",
    label: "Aesthetics",
    summary: "Non-surgical skin treatments, such as microneedling, with a consultation first. Suitability is always the practitioner's decision.",
    typicalProviders: "Aesthetics training providers, clinics and qualified practitioners",
    domain: "beauty",
    subcategories: [
      { id: "microneedling", label: "Microneedling" },
      { id: "laser_light", label: "Laser and light-based treatments" },
      { id: "skin_rejuvenation", label: "Skin rejuvenation" },
      { id: "other_aesthetics", label: "Other aesthetic treatments" },
    ],
  },
  {
    id: "permanent_makeup",
    label: "Permanent makeup",
    summary: "Brows, lips and liner by practitioners in training or building portfolios. Usually a longer commitment.",
    typicalProviders: "Permanent makeup academies and practitioners",
    domain: "beauty",
    subcategories: [
      { id: "brows", label: "Brows" },
      { id: "lips", label: "Lips" },
      { id: "eyeliner", label: "Eyeliner" },
    ],
  },
  {
    id: "massage_body",
    label: "Massage and body treatments",
    summary: "Relaxing and therapeutic treatments from therapists in training or adding new services.",
    typicalProviders: "Massage schools, spas and therapists",
    domain: "wellness",
    subcategories: [
      { id: "massage", label: "Massage" },
      { id: "body_treatments", label: "Body treatments" },
      { id: "waxing", label: "Waxing and hair removal" },
    ],
  },
  {
    id: "other_beauty_wellness",
    label: "Other beauty and wellness",
    summary: "Something else? Tell us what you'd like to try when you join.",
    typicalProviders: "Beauty and wellness professionals of all kinds",
    domain: "wellness",
    subcategories: [],
  },
];

// The "Other" category is the one that reveals a free-text field in forms.
export const OTHER_CATEGORY_ID: CategoryId = "other_beauty_wellness";

const byId = new Map(treatmentCategories.map((c) => [c.id, c]));
const byLabel = new Map(treatmentCategories.map((c) => [c.label, c]));

export function categoryById(id: CategoryId): TreatmentCategory {
  const category = byId.get(id);
  if (!category) throw new Error(`Unknown treatment category: ${id}`);
  return category;
}

export const categoryLabels = treatmentCategories.map((c) => c.label);
export const otherCategoryLabel = categoryById(OTHER_CATEGORY_ID).label;

// Forms collect labels (what the visitor ticked); submissions also carry
// the ids, which are what any import or database uses.
export function categoryIdsFromLabels(labels: string[]): CategoryId[] {
  return labels.map((label) => byLabel.get(label)?.id).filter((id): id is CategoryId => Boolean(id));
}

// Historical values used by the site's forms and example cards before
// 19 Dec 2026, and what they mean now. Some old values were broad, so they
// map to more than one id; an import should keep the original value
// alongside the mapped ids rather than guess a single one. See
// docs/data-architecture/treatment-taxonomy.md.
export const legacyCategoryMap: Record<string, CategoryId[]> = {
  Hair: ["hair_barbering"],
  Beauty: ["skincare_facials", "makeup", "lashes_brows"],
  Skin: ["skincare_facials"],
  Skincare: ["skincare_facials"],
  Makeup: ["makeup"],
  Nails: ["nails"],
  SPMU: ["permanent_makeup", "lashes_brows"],
  "Lashes & brows": ["lashes_brows"],
  Aesthetics: ["aesthetics"],
  Massage: ["massage_body"],
  "Equipment / devices": ["skincare_facials", "aesthetics"],
  Other: ["other_beauty_wellness"],
};
