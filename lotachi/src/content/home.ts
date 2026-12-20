// Homepage copy.
//
// Concise landing page (founder brief, 19 Dec, "homepage too long"): the
// homepage introduces LOTACHI and links out for detail. The four
// opportunity-type cards and the full photo and video explanation now live
// on /how-it-works (src/content/howItWorksPage.ts, `opportunityTypes`).

import type { OpportunityListing } from "@/types/opportunity";
import { ctas } from "./global";
import type { CategoryId } from "./taxonomy";

export const hero = {
  badge: "Model registration open worldwide",
  // The middle line ("discounted") is rendered in italic as the one
  // emphasis word per the approved concept's type system.
  headlineLines: ["Free and", "discounted", "beauty treatments."],
  headlineEmphasisIndex: 1,
  // Say what LOTACHI is and how you get the treatment, in plain words.
  explainer:
    "LOTACHI is building a marketplace where everyday people become treatment models for students, qualified professionals, independent practitioners, educators and brands.",
  // The worries a first-time visitor has about the word "model".
  reassurances: ["No modelling experience", "No particular look or following", "Free to register, 18+"],
  // Global demand message (founder's wording, 20 Dec), directly under the CTA.
  demand: "Starting in London and Essex. Register from anywhere in the world and help shape where we launch next.",
  // Pre-launch status: must stay on the first screen.
  note: "The marketplace is still in development. Registering doesn't book a treatment or guarantee an opportunity.",
  secondary: { label: "How it works", href: "/how-it-works" },
  ctaModel: { label: ctas.chiChi.label, href: ctas.chiChi.href },
  photo: {
    // Cropped (19 Dec) from the old composite, which had the inset portrait
    // and a "London pilot" badge baked into the pixels. One photograph only.
    src: "/home/hero-portrait.jpg",
    alt: "Close-up portrait of a woman with deep brown skin and natural coily hair in soft light",
    width: 697,
    height: 1300,
  },
};

// Directly under the hero: the short answer to "why is it free?", plus a
// one-line photo reassurance. The detail (four kinds of opportunity, what
// photos and video are for) is on /how-it-works#opportunity-types.
export const whyFree = {
  id: "why-free",
  heading: "Why free or discounted?",
  body: [
    "Professionals need real people to train on, demonstrate on or build a portfolio with.",
    "You give your time; the treatment is free or at a reduced model price.",
  ],
  // No claim about how often photos are needed (founder brief, 20 Dec).
  photoNote:
    "If photos or video are involved, you'll be told why before you agree. Yes to a treatment is never yes to promotional photos.",
  link: { label: "How opportunities and photos work", href: "/how-it-works#opportunity-types" },
};

// Treatment categories plus illustrative examples, in one section. Nothing
// is selected by default, so no detail panel shows until someone asks for
// it. Nothing here implies a live opportunity: the panel always says so.
export const categoryExplorer = {
  heading: "What would you like to try?",
  intro: "Tap a treatment to see what's involved.",
  offeredByLabel: "Usually offered by",
  // Shown for every category: the transparency every listing is designed to give.
  promise: "Before you agree, you'll see the price, who's treating you and who's supervising.",
  status: "Examples only. Nothing is bookable yet.",
  joinLabel: "Become a LOTACHI Model",
  // {category} is replaced with the category label, lower-cased.
  joinHint: "We'll preselect {category} for you.",
  closeLabel: "Close",
  // Images are 1:1 tiles. The three added on 19 Dec are listed in HANDOVER's
  // photo provenance table.
  items: [
    { id: "hair_barbering", image: { src: "/home/category-hair.jpg", alt: "A stylist blow-drying a client's curly hair against a pink backdrop", width: 463, height: 463 } },
    { id: "skincare_facials", image: { src: "/home/category-skin.jpg", alt: "A client reclined wearing a sheet face mask during a skin treatment", width: 450, height: 450 } },
    { id: "makeup", image: { src: "/home/category-makeup.jpg", alt: "A makeup artist brushing highlighter onto a client's cheek", width: 800, height: 800 } },
    { id: "nails", image: { src: "/home/category-nails.jpg", alt: "A nail technician's gloved hands resting over a client's freshly polished red nails", width: 450, height: 450 } },
    { id: "lashes_brows", image: { src: "/home/category-lashes-brows.jpg", alt: "A technician applying lash extensions with tweezers", width: 797, height: 1200 } },
    { id: "aesthetics", image: { src: "/home/category-aesthetics.jpg", alt: "A client reclined receiving a supervised skin treatment", width: 1200, height: 800 } },
    { id: "permanent_makeup", image: { src: "/home/category-permanent-makeup.jpg", alt: "A gloved practitioner mapping a client's brows before a permanent makeup treatment", width: 800, height: 800 } },
    { id: "massage_body", image: { src: "/home/category-massage.jpg", alt: "A therapist's hands giving a client a back massage", width: 600, height: 600 } },
    { id: "other_beauty_wellness", image: { src: "/home/category-other-wellness.jpg", alt: "A woman with braids relaxing with gold under-eye patches", width: 800, height: 800 } },
  ] as { id: CategoryId; image: { src: string; alt: string; width: number; height: number } }[],
};

// Kept as `whereWeAre` only because SignupCounter.tsx imports
// `whereWeAre.signupCountTemplate` directly (real, Vercel-Blob-backed
// functionality, not a mockup).
export const whereWeAre = {
  signupCountTemplate: "{count} people have registered as LOTACHI models",
};

// Illustrative only, not live opportunities. No comparison "normal"
// prices: invented reference prices are a DMCC Act 2024 risk, so
// comparablePrice stays null until a real provider supplies a genuine one.
// Every card using this data
// must be labelled "Illustrative example: not a live listing" in the UI.
// Shaped to the OpportunityListing type (src/types/opportunity.ts) so the
// cards demonstrate the transparency a real listing is designed to provide.
// At least one example per launch category (Hair, Beauty, Aesthetics,
// Nails, SPMU).
// Titles follow a consistent "[context]: [specific treatment]" pattern,
// naming the actual technique (e.g. "BIAB") rather than a generic category
// description. `subcategory` carries that same specific treatment type;
// for Beauty/Aesthetics this is also what would let Skin become its own
// top-level category later if volume justifies it.
export const exampleOpportunities: OpportunityListing[] = [
  {
    id: "example-hair-urgent-colour",
    categoryId: "hair_barbering",
    subcategory: "Balayage",
    title: "Urgent training session: balayage colour correction",
    location: "London",
    reason: "Training",
    performedBy: "Final-stage hairdressing student",
    supervision: "Supervised throughout by a qualified tutor",
    priceType: "Free",
    modelPrice: "Free",
    comparablePrice: null,
    durationMinutes: 180,
    eligibility: ["Hair not chemically coloured within the last 4 weeks"],
    modelCharacteristicsSought: "Looking for a range of hair types and lengths, ask if you're unsure whether yours fits",
    media: { photosOrVideoTaken: true, usage: ["Training records", "Portfolio"], faceIdentifiable: false, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "This slot is last-minute, please only apply if you can definitely attend",
    notice: "Tomorrow",
  },
  {
    id: "example-beauty-chemical-peel",
    categoryId: "skincare_facials",
    subcategory: "Chemical peel",
    title: "Discounted training session: chemical peel",
    location: "London",
    reason: "Training",
    performedBy: "Beauty therapy student",
    supervision: "Supervised throughout by a qualified tutor",
    priceType: "Discounted",
    modelPrice: "£15",
    comparablePrice: null,
    durationMinutes: 60,
    eligibility: ["Full consultation carried out before anything proceeds", "No active skin infections in the treatment area"],
    modelCharacteristicsSought: null,
    media: { photosOrVideoTaken: true, usage: ["Training records"], faceIdentifiable: false, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "This week",
  },
  {
    id: "example-aesthetics-microneedling",
    categoryId: "aesthetics",
    subcategory: "Microneedling",
    title: "Discounted training session: microneedling",
    location: "London",
    reason: "Training",
    performedBy: "Aesthetics practitioner in training",
    supervision: "Supervised throughout by a qualified aesthetics tutor",
    priceType: "Discounted",
    modelPrice: "£25",
    comparablePrice: null,
    durationMinutes: 60,
    eligibility: ["Full consultation carried out before anything proceeds", "No active skin infections or recent sunburn in the treatment area"],
    modelCharacteristicsSought: null,
    media: { photosOrVideoTaken: true, usage: ["Clinical notes", "Training records"], faceIdentifiable: true, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "This week",
  },
  {
    id: "example-nails-newly-qualified",
    categoryId: "nails",
    subcategory: "BIAB",
    title: "Newly qualified practitioner: BIAB (builder gel) nails",
    location: "London",
    reason: "Newly qualified practitioner",
    performedBy: "Newly qualified nail technician",
    supervision: "Salon owner available on-site throughout",
    priceType: "Discounted",
    modelPrice: "£20",
    comparablePrice: null,
    durationMinutes: 60,
    eligibility: ["No known nail or skin conditions affecting the treatment area"],
    modelCharacteristicsSought: null,
    media: { photosOrVideoTaken: false, usage: [], faceIdentifiable: false, requiresSeparateConsent: false },
    aftercareProvided: true,
    cancellationPolicy: "Please give at least 24 hours' notice",
    notice: "Next 2 weeks",
  },
  {
    id: "example-hair-independent-portfolio",
    categoryId: "hair_barbering",
    subcategory: "Creative colour",
    title: "Portfolio session: creative colour from an independent hairdresser",
    location: "London",
    reason: "Portfolio",
    performedBy: "Independent, self-employed hairdresser",
    supervision: "Independently delivered; no academy, clinic or employer oversight",
    priceType: "Discounted",
    modelPrice: "£20",
    comparablePrice: null,
    durationMinutes: 90,
    eligibility: ["Hair not chemically treated within the last 2 weeks"],
    modelCharacteristicsSought: "Looking for a range of hair lengths and textures for portfolio variety",
    media: { photosOrVideoTaken: true, usage: ["Portfolio", "Social media"], faceIdentifiable: true, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "Flexible dates",
  },
  {
    id: "example-spmu-lash-lift",
    categoryId: "lashes_brows",
    subcategory: "Lash lift & tint",
    title: "Portfolio session: lash lift and tint",
    location: "London",
    reason: "Portfolio",
    performedBy: "Newly qualified lash and brow technician",
    supervision: "Working independently as a newly qualified practitioner; academy remains available for support",
    priceType: "Free",
    modelPrice: "Free",
    comparablePrice: null,
    durationMinutes: 60,
    eligibility: ["No active eye infections", "No lash extensions currently worn"],
    modelCharacteristicsSought: "Looking for a range of lash lengths and skin tones for portfolio variety",
    media: { photosOrVideoTaken: true, usage: ["Portfolio", "Social media"], faceIdentifiable: true, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "Flexible dates",
  },
  {
    id: "example-massage-wood-therapy",
    categoryId: "massage_body",
    subcategory: "Wood therapy",
    title: "Discounted training session: wood therapy massage",
    location: "London",
    reason: "Training",
    performedBy: "Massage therapy student",
    supervision: "Supervised throughout by a qualified tutor",
    priceType: "Discounted",
    modelPrice: "£25",
    comparablePrice: null,
    durationMinutes: 60,
    eligibility: ["No known circulatory conditions or recent injuries in the treatment area", "Not currently pregnant"],
    modelCharacteristicsSought: null,
    media: { photosOrVideoTaken: true, usage: ["Training records"], faceIdentifiable: false, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "This week",
  },
  // TODO: founder/photo to confirm, needs a genuine nanoblading reference
  // photo (a blade tool creating hair-stroke marks) before this is added to
  // opportunityDiscovery.items below; the lash-lift photo above was
  // previously mislabelled as nanoblading and has been corrected.
  {
    id: "example-spmu-portfolio-brows",
    categoryId: "permanent_makeup",
    subcategory: "Nanoblading",
    title: "Portfolio session: nanobladed brows",
    location: "London",
    reason: "Portfolio",
    performedBy: "Newly qualified permanent makeup practitioner",
    supervision: "Working independently as a newly qualified practitioner; academy remains available for support",
    priceType: "Free",
    modelPrice: "Free",
    comparablePrice: null,
    durationMinutes: 120,
    eligibility: ["Not currently pregnant or breastfeeding", "No previous permanent makeup in the treatment area"],
    modelCharacteristicsSought: "Looking for a range of brow shapes and skin tones for portfolio variety",
    media: { photosOrVideoTaken: true, usage: ["Portfolio", "Social media"], faceIdentifiable: true, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "This slot is last-minute, please only apply if you can definitely attend",
    notice: "Last-minute",
  },
];

// Photo credits: Pexels stock photography (free for commercial use, no
// attribution legally required). Confirm or relicense with fully bespoke
// photography before public launch if the founder wants original imagery.
export const opportunityDiscovery = {
  eyebrow: "A preview of the LOTACHI experience",
  // Deliberately not "Your next discovery" or "Browse": these are
  // illustrative examples, not a bookable listings feed.
  heading: "What an opportunity looks like",
  // Bold lead-in + plain rest, matching the shorter homepage's helper-text
  // pattern used across this rebuild.
  subheading: "Illustrative examples.",
  subheadingRest: "Nothing here can be booked yet.",
  cardBadge: "Example · not bookable",
  showAllLabel: "Show all examples",
  priceLabel: "Model price",
  // Shown when a category filter (wired up in Part 5) matches nothing.
  emptyState: "No examples for {category} yet. Register as a LOTACHI model and tell us you're interested.",
  // The explorer and the examples share one section, so this sits under the
  // category chips as a sub-heading.
  expandLabel: "What to expect",
  // Appended to each card's "What to expect" list from the listing data, so
  // every example shows its purpose and requirements (founder decision G).
  purposeLabel: "Purpose",
  requirementsLabel: "Requirements",
  // Five of the exampleOpportunities above, matched to the photos sourced
  // for this section. Deliberately not all free (one is £20): an all-free
  // preview read as unrealistic in review. Includes one
  // independently-delivered opportunity alongside the academy-based
  // examples, so an independent professional sees themselves represented,
  // not only training academies and clinics. Covers all five launch
  // categories at least once. Only the first three show by default, the
  // rest stay in this array so the category filter (Part 5) has something
  // to reveal.
  //
  // `metaLine` condenses the old two-row "Performed by" / "Supervision"
  // fields into the single line the shorter card design now shows.
  items: [
    {
      opportunityId: "example-beauty-chemical-peel",
      metaLine: "Beauty therapy student · tutor present",
      // "What happens" line is illustrative placeholder copy. TODO: founder
      // to confirm or rewrite once a real chemical-peel example is sourced.
      // Duration and supervision lines are the real exampleOpportunities
      // fields, just in longer form.
      whatToExpect: [
        "Session length: about 1 hour.",
        "A tutor stays with you throughout and checks in before, during and after.",
        "What happens: a consultation and patch test, then the peel applied in stages with time to settle between each.",
      ],
      image: {
        src: "/home/opportunity-chemical-peel.jpg",
        alt: "A Chi Chi receiving a supervised chemical peel treatment",
        width: 1200,
        height: 1800,
      },
    },
    {
      opportunityId: "example-hair-urgent-colour",
      metaLine: "Final-year student · educator present",
      // Placeholder "what happens" line. TODO: founder to confirm wording.
      whatToExpect: [
        "Session length: about 3 hours.",
        "An educator supervises the whole appointment.",
        "What happens: a colour consultation, then correction work in sections, with breaks built in.",
      ],
      image: {
        src: "/home/opportunity-balayage.jpg",
        alt: "A Chi Chi receiving a supervised balayage colour application",
        width: 1800,
        height: 1200,
      },
    },
    {
      opportunityId: "example-nails-newly-qualified",
      metaLine: "Newly qualified technician · salon owner on-site",
      // Placeholder "what happens" line. TODO: founder to confirm wording.
      whatToExpect: [
        "Session length: about 1 hour.",
        "The salon owner is on-site for the whole appointment.",
        "What happens: nail prep, then builder gel (BIAB) applied and shaped to your preferred length.",
      ],
      image: {
        src: "/home/opportunity-biab.jpg",
        alt: "A nail technician applying BIAB gel polish to a client's nails",
        width: 1120,
        height: 1400,
      },
    },
    {
      opportunityId: "example-hair-independent-portfolio",
      metaLine: "Independent hairdresser · no academy oversight",
      // Placeholder "what happens" line. TODO: founder to confirm wording.
      whatToExpect: [
        "Session length: about 1.5 hours.",
        "Delivered independently: no academy or clinic oversight.",
        "What happens: a consultation on the look you're both going for, then the colour work itself.",
      ],
      image: {
        src: "/home/opportunity-independent-hairdresser.jpg",
        alt: "An independent hairdresser cutting a client's hair in a cosy, independent salon setting",
        width: 1333,
        height: 2000,
      },
    },
    {
      opportunityId: "example-spmu-lash-lift",
      metaLine: "Newly qualified practitioner · academy support available",
      // Placeholder "what happens" line. TODO: founder to confirm wording.
      whatToExpect: [
        "Session length: about 1 hour.",
        "A newly qualified practitioner, with academy support available if needed.",
        "What happens: a patch test, then the lift and tint applied and timed in stages.",
      ],
      image: {
        src: "/home/opportunity-lash-lift.jpg",
        alt: "A practitioner performing a lash lift and tint",
        width: 1120,
        height: 1400,
      },
    },
    {
      opportunityId: "example-massage-wood-therapy",
      metaLine: "Massage therapy student · tutor present",
      // Placeholder "what happens" line. TODO: founder to confirm wording.
      whatToExpect: [
        "Session length: about 1 hour.",
        "A qualified massage tutor supervises throughout.",
        "What happens: a consultation, then wood therapy massage applied to the treatment area in sections.",
      ],
      image: {
        src: "/home/opportunity-wood-therapy.jpg",
        alt: "A Chi Chi receiving a supervised wood therapy massage",
        width: 1717,
        height: 2576,
      },
    },
    {
      // Previously missing from this list entirely, the Aesthetics tile
      // had a matching exampleOpportunities entry all along, but with no
      // item here it always hit the empty state instead of showing it.
      opportunityId: "example-aesthetics-microneedling",
      metaLine: "Aesthetics practitioner in training · tutor present",
      // Placeholder "what happens" line. TODO: founder to confirm wording.
      whatToExpect: [
        "Session length: about 1 hour.",
        "A qualified aesthetics tutor supervises throughout.",
        "What happens: a consultation and patch test, then microneedling applied in sections.",
      ],
      image: {
        src: "/home/opportunity-microneedling.jpg",
        alt: "A Chi Chi receiving a supervised microneedling treatment",
        width: 1200,
        height: 1800,
      },
    },
  ],
};

// "Meet the Chi Chis": the dictionary entry is the brand's signature, kept
// in short form (headword, pronunciation, the founder's definition, four
// portraits). The usage notes it used to carry are covered by the hero
// ("no modelling experience needed") and the photo note under it.
// No middle dot in `word`: it clashed with the dots on the two "i"s at
// display size.
export const chiChiDictionary = {
  eyebrow: "Meet the Chi Chis",
  dictionaryLabel: "The LOTACHI dictionary",
  word: "Chi Chi",
  ipa: "/ˈtʃiː tʃiː/",
  partOfSpeech: "noun",
  pluralNote: "plural Chi Chis",
  // The founder's suggested wording (20 Dec), verbatim after "A Chi Chi is". Replaces the 19 Dec definition.
  definition:
    "A member of the LOTACHI community who is interested in receiving free or discounted beauty treatments by taking part in professional training, demonstrations, portfolio sessions or new service development.",
  // Usage note: treatment modelling is not fashion or commercial modelling.
  usageNote:
    "Not a fashion or commercial model: no experience needed, and not every opportunity involves public photos or content.",
  // The dictionary has just defined "Chi Chi", so it can use the community CTA.
  cta: { label: ctas.chiChiCommunity.label, href: ctas.chiChiCommunity.href },
  // Four 3:4 portraits, diverse in age and look.
  photos: [
    { src: "/home/chichi-portrait-studio-short-hair.jpg", alt: "A Chi Chi with short dark hair and red earrings, smiling" },
    { src: "/home/chichi-portrait-2.jpg", alt: "A Chi Chi with long silver hair, smiling warmly" },
    { src: "/home/chichi-portrait-studio-laughing.jpg", alt: "A Chi Chi in a rust turtleneck, laughing" },
    { src: "/home/chichi-portrait-4.jpg", alt: "A Chi Chi laughing joyfully" },
  ],
};

// Trust band: the founder and the Model Care Standard side by side, each a
// short statement and a link. The full story is on /about, the full
// standard on /standards.
export const founderHome = {
  heading: "Meet our founder",
  body: "Amaka Ananti, a software engineer and former professional makeup artist, founded LOTACHI after struggling to find treatment opportunities or know what to expect from them.",
  photo: { src: "/founder-amaka.jpg", alt: "Amaka Ananti, founder of LOTACHI", width: 420, height: 420 },
  cta: { label: "Read our story", href: "/about" },
};

export const modelCareStrip = {
  // Pilot-scoped on purpose: no providers are live yet (founder decision,
  // 17 Dec: an existing, evolving written policy, not an accreditation).
  heading: "The Model Care Standard",
  body: "Every LOTACHI model deserves the same dignity, respect and standard of care, regardless of the price they pay or the purpose of the session. Our written policy, not an accreditation.",
  cta: { label: "Read the standard", href: "/standards" },
};

// One business section with two pathways (providers, brands), replacing the
// two separate colour-blocked panels.
export const businessPathways = {
  heading: "For businesses",
  // Makes the US route discoverable from the homepage (founder brief, 20 Dec).
  usLink: { lead: "In the US?", label: "LOTACHI in the US", href: "/us" },
  providers: {
    label: "Providers",
    heading: "Your next model starts here.",
    body: "Independent professionals, salons, clinics, academies and educators. No salon or company needed; no setup or subscription fees during the pilot.",
    cta: { label: ctas.londonPilot.label, href: ctas.londonPilot.href },
    secondary: { label: "Outside the UK? Register interest", href: ctas.international.href },
  },
  brands: {
    label: "Brands",
    heading: "Connect with the people who shape beauty.",
    body: "Models for education, practitioner networks and sponsored experiences. Early stage: no partnerships yet.",
    cta: { label: ctas.brand.label, href: ctas.brand.href },
    secondary: { label: "How brand partnerships work", href: "/brands" },
  },
};

// Closing CTA, also used on /how-it-works. Registration first, then where
// LOTACHI stands (now / pilot / in development), then the mailing list as a
// lighter ask behind a disclosure.
export const closingCta = {
  heading: "Join the movement. Become a Chi\u00a0Chi.",
  body: "Register free from anywhere, 18+. Areas with more registrations become stronger candidates for launch, alongside provider availability and operational readiness.",
  cta: { label: ctas.chiChiCommunity.label, href: ctas.chiChiCommunity.href },
  statusLabel: "Where LOTACHI is today",
  status: [
    { label: "Now", body: "Model registration, open worldwide" },
    { label: "Pilot", body: "Matching by hand in London and Essex, not started yet" },
    { label: "In development", body: "The LOTACHI marketplace" },
  ],
  mailingListLead: "Not ready yet? Get occasional updates by email",
  emailLabel: "Email address for updates",
  emailPlaceholder: "you@example.com",
  mailingListLabel: "Get updates",
  photo: {
    src: "/home/audience-chi-chis.jpg",
    alt: "A Chi Chi smiling in a salon chair, hair clipped up for a styling session",
    width: 1600,
    height: 1200,
  },
};
