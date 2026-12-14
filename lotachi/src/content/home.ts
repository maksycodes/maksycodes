// Homepage copy.

import type { OpportunityListing } from "@/types/opportunity";

export const hero = {
  badge: "Early access · London pilot",
  // The middle line ("discounted") is rendered in italic as the one
  // emphasis word per the approved concept's type system.
  headlineLines: ["Free and", "discounted", "model opportunities."],
  headlineEmphasisIndex: 1,
  explainer:
    "Model treatments for practitioners in training. See the price, who'll treat you and how they're supervised, before you go.",
  note: "Free to join, from anywhere. We'll email you as opportunities open.",
  emailLabel: "Email address",
  emailPlaceholder: "you@example.com",
  ctaJoin: { label: "Join free" },
  ctaModel: { label: "Join the early access list", href: "/models" },
  ctaProvider: { label: "Become a founding provider", href: "/providers" },
  photo: {
    src: "/home/hero-editorial.jpg",
    alt: "An aspirational editorial beauty portrait of a woman in natural light",
    width: 2000,
    height: 3000,
  },
  // A smaller portrait inset over the main photo's bottom edge, with the
  // badge sitting just beneath it — the layered photo treatment from the
  // approved concept.
  insetPhoto: {
    src: "/home/opportunity-balayage.jpg",
    alt: "A Chi Chi smiling during her colour treatment",
    width: 1800,
    height: 1800,
  },
};

// "Explore by treatment" category grid — a browsing entry point, not a
// filtered live search (nothing is bookable yet). Six categories, matching
// the full set ModelForm already asks Chi Chis to choose from in
// categoryOptions (src/content/models.ts), so this grid never promises a
// category the sign-up form doesn't actually capture.
export const categoryGrid = {
  heading: "Explore by treatment",
  items: [
    { slug: "hair", label: "Hair", image: { src: "/home/category-hair.jpg", alt: "A stylist blow-drying a client's curly hair against a pink backdrop", width: 463, height: 463 } },
    { slug: "skin", label: "Skin", image: { src: "/home/category-skin.jpg", alt: "A client reclined wearing a sheet face mask during a skin treatment", width: 450, height: 450 } },
    { slug: "nails", label: "Nails", image: { src: "/home/category-nails.jpg", alt: "A nail technician's gloved hands resting over a client's freshly polished red nails", width: 450, height: 450 } },
    { slug: "makeup", label: "Makeup", image: { src: "/home/category-makeup.jpg", alt: "A makeup artist applying lip colour to a seated client in profile", width: 455, height: 455 } },
    { slug: "lashes-brows", label: "Lashes & brows", image: { src: "/home/category-lashes-brows.jpg", alt: "A technician applying lash extensions with tweezers", width: 797, height: 1200 } },
    { slug: "aesthetics", label: "Aesthetics", image: { src: "/home/category-aesthetics.jpg", alt: "A client reclined receiving a supervised facial treatment", width: 1200, height: 800 } },
  ],
};

export const founderHome = {
  eyebrow: "Meet our founder",
  heading: "Beauty, possibility and a little more choice.",
  body: [
    "Founded by Amaka Ananti, a software engineer and former makeup artist, LOTACHI grew out of her own journey with skincare.",
    "After experiencing first-hand how hard it was to find the right opportunities, Amaka set out to build something better for both sides.",
  ],
  photo: { src: "/founder-amaka.jpg", alt: "Amaka Ananti, founder of LOTACHI" },
  linkedinUrl: "https://uk.linkedin.com/in/amaka-ananti",
  cta: { label: "Read my story", href: "/about" },
};

// Kept as `whereWeAre` (rather than folded into the two blocks below) only
// because SignupCounter.tsx imports `whereWeAre.signupCountTemplate`
// directly and is deliberately left untouched — it's real, live
// Vercel-Blob-backed functionality, not a mockup.
export const whereWeAre = {
  signupCountTemplate: "{count} Chi Chis have joined early access",
};

// "Where we are right now" content: the existing market evidence
// (MarketOpportunitySection.tsx) and LOTACHI's own current progress
// (StatusAudienceSection.tsx). `stats` is an array (not
// three hardcoded fields) specifically so swapping in real traction
// metrics later is a one-line data change.
// Condensed to a single statement rather than a three-number stat row: the
// figures tell a useful story about supply, but "one London training
// college advertised 129 model spaces across 36 sessions in eight days" is
// easier to read as one sentence than as three disconnected numbers.
export const marketOpportunity = {
  eyebrow: "The opportunity is already here",
  heading: "Scattered. Not for long.",
  intro: "Model opportunities live across websites, social media and private groups. LOTACHI brings them into one place.",
  statement: "One London training college advertised 129 model spaces across 36 sessions in eight days.",
  sourceNote: "17 to 24 November 2026. Not LOTACHI listings, bookings or confirmed unfilled spaces.",
};

export const whereWeAreToday = {
  eyebrow: "Where we are today",
  heading: "Building something better, together.",
  body: "We're building a global community around beauty opportunities — join us and help shape what's next.",
  checklist: [
    "Early-access registrations — worldwide",
    "Founding provider enquiries — worldwide",
    "Brand partnership enquiries — worldwide",
    "Initial pilot — in and around London",
  ],
  disclosure: "Free to join. Open worldwide. Initial pilot in and around London.",
  // Reuses the real hero CTA rather than inventing a new destination.
  cta: hero.ctaModel,
  // Deliberately no traction numbers here yet (registered Chi Chis, active
  // providers, placements, brand partnerships). This block is laid out so
  // a stats row can be added here once those are real and non-zero — see
  // StatusAudienceSection.tsx.
};

// Illustrative only — not live opportunities. Every card using this data
// must be labelled "Illustrative example — not a live listing" in the UI.
// Shaped to the OpportunityListing type (src/types/opportunity.ts) so the
// cards demonstrate the transparency a real listing is designed to provide.
// At least one example per launch category (Hair, Beauty, Aesthetics,
// Nails, SPMU) — six in total, filling two full rows in the grid.
// Titles follow a consistent "[context] — [specific treatment]" pattern —
// naming the actual technique (e.g. "Russian lip filler", "BIAB") rather
// than a generic category description. `subcategory` carries that same
// specific treatment type; for Beauty/Aesthetics this is also what would
// let Skin become its own top-level category later if volume justifies it.
export const exampleOpportunities: OpportunityListing[] = [
  {
    id: "example-hair-urgent-colour",
    category: "Hair",
    subcategory: "Balayage",
    title: "Urgent training session: balayage colour correction",
    location: "London",
    reason: "Training",
    performedBy: "Final-stage hairdressing student",
    supervision: "Supervised throughout by a qualified tutor",
    priceType: "Free",
    modelPrice: "Free",
    comparablePrice: "£85–£120 at standard salon rate",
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
    category: "Beauty",
    subcategory: "Chemical peel",
    title: "Discounted training session: chemical peel",
    location: "London",
    reason: "Training",
    performedBy: "Beauty therapy student",
    supervision: "Supervised throughout by a qualified tutor",
    priceType: "Discounted",
    modelPrice: "£15",
    comparablePrice: "£70 standard clinic rate",
    durationMinutes: 60,
    eligibility: ["Full consultation carried out before anything proceeds", "No active skin infections in the treatment area"],
    modelCharacteristicsSought: null,
    media: { photosOrVideoTaken: true, usage: ["Training records"], faceIdentifiable: false, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "This week",
  },
  {
    id: "example-aesthetics-lip-filler",
    category: "Aesthetics",
    subcategory: "Russian lip filler",
    title: "Discounted training session: Russian lip filler",
    location: "London",
    reason: "Training",
    performedBy: "Aesthetics practitioner in training",
    supervision: "Supervised throughout by a qualified aesthetics tutor",
    priceType: "Discounted",
    modelPrice: "£40",
    comparablePrice: "£180 standard clinic rate",
    durationMinutes: 45,
    eligibility: ["Full consultation carried out before anything proceeds", "Not currently pregnant or breastfeeding"],
    modelCharacteristicsSought: null,
    media: { photosOrVideoTaken: true, usage: ["Clinical notes", "Training records"], faceIdentifiable: true, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "Flexible dates",
  },
  {
    id: "example-aesthetics-microneedling",
    category: "Aesthetics",
    subcategory: "Microneedling",
    title: "Discounted training session: microneedling",
    location: "London",
    reason: "Training",
    performedBy: "Aesthetics practitioner in training",
    supervision: "Supervised throughout by a qualified aesthetics tutor",
    priceType: "Discounted",
    modelPrice: "£25",
    comparablePrice: "£120 standard clinic rate",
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
    category: "Nails",
    subcategory: "BIAB",
    title: "Newly qualified practitioner: BIAB application on hands",
    location: "London",
    reason: "Newly qualified practitioner",
    performedBy: "Newly qualified nail technician",
    supervision: "Salon owner available on-site throughout",
    priceType: "Discounted",
    modelPrice: "£20",
    comparablePrice: "£45 standard salon price",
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
    category: "Hair",
    subcategory: "Creative colour",
    title: "Portfolio session: creative colour from an independent hairdresser",
    location: "London",
    reason: "Portfolio",
    performedBy: "Independent, self-employed hairdresser",
    supervision: "Independently delivered; no academy, clinic or employer oversight",
    priceType: "Discounted",
    modelPrice: "£20",
    comparablePrice: "£90 standard salon rate",
    durationMinutes: 90,
    eligibility: ["Hair not chemically treated within the last 2 weeks"],
    modelCharacteristicsSought: "Looking for a range of hair lengths and textures for portfolio variety",
    media: { photosOrVideoTaken: true, usage: ["Portfolio", "Social media"], faceIdentifiable: true, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "Flexible dates",
  },
  {
    id: "example-spmu-portfolio-brows",
    category: "SPMU",
    subcategory: "Nanoblading",
    title: "Portfolio session: nanobladed brows",
    location: "London",
    reason: "Portfolio",
    performedBy: "Newly qualified SPMU practitioner",
    supervision: "Working independently as a newly qualified practitioner; academy remains available for support",
    priceType: "Free",
    modelPrice: "Free",
    comparablePrice: "£150–£250 typical studio rate",
    durationMinutes: 120,
    eligibility: ["Not currently pregnant or breastfeeding", "No previous SPMU in the treatment area"],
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
  // Deliberately not "Your next discovery" or "Browse" — these are
  // illustrative examples, not a bookable listings feed.
  heading: "What an opportunity looks like",
  subheading: "Illustrative examples, not live listings.",
  subheadingRest: "Nothing here can be booked yet.",
  cardBadge: "Example · not bookable",
  priceLabel: "Model price",
  moreLink: { label: "Find out more", href: "/how-it-works" },
  // Sits directly beneath the examples, right where a visitor would be
  // asking exactly this about a £40 treatment: who performs it and what
  // supervision applies. Links to the full standard rather than repeating
  // it, since supervision level varies by listing (student vs newly
  // qualified practitioner) and can't be guaranteed as a blanket claim.
  standardsLink: { label: "See who'll perform your treatment and what supervision applies", href: "/standards" },
  // Six of the seven exampleOpportunities above, matched to the photos
  // sourced for this section — filling two full rows in the sm/lg grid
  // (3 columns at lg) rather than leaving a dangling single-card row.
  // Deliberately not all free (one is £40): an all-free preview read as
  // unrealistic in review. Includes one independently-delivered
  // opportunity alongside the academy-based examples, so an independent
  // professional sees themselves represented, not only training academies
  // and clinics. Covers all five launch categories at least once (one
  // extra Hair example for the independent-professional representation).
  items: [
    {
      opportunityId: "example-beauty-chemical-peel",
      image: {
        src: "/home/opportunity-chemical-peel.jpg",
        alt: "A Chi Chi receiving a supervised chemical peel treatment",
        width: 1200,
        height: 1800,
      },
    },
    {
      opportunityId: "example-hair-urgent-colour",
      image: {
        src: "/home/opportunity-balayage.jpg",
        alt: "A Chi Chi receiving a supervised balayage colour application",
        width: 1800,
        height: 1200,
      },
    },
    {
      opportunityId: "example-aesthetics-lip-filler",
      image: {
        src: "/home/opportunity-lip-filler.jpg",
        alt: "A Chi Chi receiving a supervised Russian lip filler treatment from a gloved practitioner",
        width: 1323,
        height: 1800,
      },
    },
    {
      opportunityId: "example-nails-newly-qualified",
      image: {
        src: "/home/opportunity-biab.jpg",
        alt: "A nail technician applying BIAB gel polish to a client's nails",
        width: 1120,
        height: 1400,
      },
    },
    {
      opportunityId: "example-hair-independent-portfolio",
      image: {
        src: "/home/opportunity-independent-hairdresser.jpg",
        alt: "An independent hairdresser cutting a client's hair in a cosy, independent salon setting",
        width: 1333,
        height: 2000,
      },
    },
    {
      opportunityId: "example-spmu-portfolio-brows",
      image: {
        src: "/home/opportunity-nanoblading.jpg",
        alt: "A supervised SPMU practitioner nanoblading a client's eyebrows",
        width: 1120,
        height: 1400,
      },
    },
  ],
};

// "Meet the Chi Chis" dictionary-style section. Kept aspirational and
// inclusive rather than clinical: the two definitions describe a role
// (someone who models treatments) and a disposition (curious, and expects
// transparency), not an appearance, age or look — consistent with the
// site-wide rule that joining never implies any particular appearance.
export const chiChiDictionary = {
  eyebrow: "Meet the Chi Chis",
  dictionaryLabel: "The LOTACHI dictionary",
  word: "Chi·Chi",
  ipa: "/ˈtʃiː tʃiː/",
  partOfSpeech: "noun",
  pluralNote: "plural Chi Chis",
  definitions: [
    "A member of the LOTACHI community who models treatments for practitioners in training.",
    "Someone curious about beauty who expects to know the price, the practitioner, and the plan before anyone begins.",
  ],
  quote: "Ask a Chi Chi. She'll know who's doing the treatment, and who's checking it.",
  cta: { label: "Become a founding Chi Chi", href: "/models" },
  ctaNote: "Founding Chi Chis hear first about London pilot opportunities and help shape the Model Care Standard.",
};

export const howLotachiWorks = {
  heading: "How LOTACHI works",
  intro: "Opportunities open in London first. Join now from anywhere.",
  steps: [
    { number: "01", title: "Join free", body: "Sign up with your email and tell us which treatments you're curious about." },
    { number: "02", title: "Discover", body: "As the pilot opens, see each opportunity with its price, practitioner and supervision shown upfront." },
    { number: "03", title: "Attend", body: "Go knowing what to expect, who's treating you and how to raise a concern." },
  ],
};

// The Model Care Standard panel shown on the homepage. Principle text
// itself still comes from standards.ts (modelCareStandardTeaser below) so
// this never drifts from the full standard — this object only carries the
// emblem/panel-specific copy.
export const modelCareStandardPanel = {
  emblemInitials: "MCS",
  emblemRingText: "Model Care Standard · LOTACHI ·",
  heading: "The Model Care Standard",
  body: "LOTACHI's own written commitments for how the providers we recruit should treat Chi Chis.",
  cta: { label: "Read the full standard", href: "/standards" },
  disclaimer:
    "The standard is set by LOTACHI. It is not an independent accreditation or certification, and it does not guarantee clinical outcomes. All treatments carry some risk, and providers remain responsible for the care they give.",
};

// "For partners" — a four-tile photo grid so a visitor landing on the
// consumer-first homepage can immediately see the full range of partners
// LOTACHI works with (not just "academies" or "brands" as two abstract
// categories), then one shared provider CTA plus a separate brand CTA,
// since brands go through their own /brands enquiry flow rather than the
// provider sign-up form. Category labels match the providerTypeOptions in
// src/content/providers.ts (Training academy or college → "Educators &
// academies"; Salon or clinic → "Salons & clinics"; Independent
// hairdresser/barber/beauty professional and Independent educator or
// trainer → "Independent professionals"), so a visitor who recognises
// themselves in a tile lands on a form that actually names their role.
export const partnersSection = {
  eyebrow: "For partners",
  heading: "Your talent. Your next model.",
  body: "Whether you're an independent hairdresser, a salon or clinic, a training academy, or a beauty brand, LOTACHI helps you connect with Chi Chis looking for model opportunities.",
  categories: [
    {
      slug: "independent-professionals",
      label: "Independent professionals",
      image: { src: "/home/partner-independent.jpg", alt: "An independent beauty professional working one-on-one with a client", width: 1600, height: 1200 },
    },
    {
      slug: "salons-clinics",
      label: "Salons & clinics",
      image: { src: "/home/partner-salon.jpg", alt: "A busy salon floor with several stylists and clients", width: 1600, height: 1200 },
    },
    {
      slug: "educators-academies",
      label: "Educators & academies",
      image: { src: "/home/partner-academy.jpg", alt: "A trainer demonstrating a technique to students in a training session", width: 1600, height: 1200 },
    },
    {
      slug: "brands-distributors",
      label: "Brands & distributors",
      image: { src: "/home/partner-brand.jpg", alt: "Beauty brand products arranged on a counter", width: 1600, height: 1200 },
    },
  ],
  providerCta: { label: "Become a founding provider", href: "/providers" },
  providerCtaNote: "Independent or established. One chair or multiple locations.",
  brandCta: { label: "Partner with us", href: "/brands" },
};

// Closing CTA: progressive by design — email is the only required field,
// city is optional and framed as helping us plan the next pilot area, not
// as a gate. Full treatment preferences stay on the dedicated /models form
// rather than being crammed in here.
export const closingCta = {
  headlineLines: ["Join the founding Chi Chis, ", "wherever you are."],
  headlineEmphasisIndex: 1,
  body: "We're piloting in London first. Registration is free and open worldwide, so we know where to go next.",
  emailLabel: "Email address",
  emailPlaceholder: "you@example.com",
  cityLabel: "Your city (optional)",
  cityPlaceholder: "e.g. Manchester, Lagos",
  ctaLabel: "Join free",
  photo: {
    src: "/home/audience-chi-chis.jpg",
    alt: "A group of Chi Chis laughing together",
    width: 1600,
    height: 1200,
  },
};

export const beautyMeetsOpportunity = {
  heading: "For beauty explorers. For providers.",
  // "Chi Chi" isn't introduced until visitors already understand the role
  // (the hero already says "as a treatment model"), so this intro and both
  // card titles below describe the role in plain terms first — the
  // community name can still appear further down the page once it has a
  // clear meaning attached to it.
  subheading: "Want free or discounted treatments? Run training or clinical sessions? This is for you.",
  chiChis: {
    title: "Become a treatment model",
    body: "Discover more. Spend less.",
    cta: { label: "Join free", href: "/for-models" },
    image: {
      src: "/home/audience-chi-chis.jpg",
      alt: "A Chi Chi having her hair styled in a salon",
      width: 1200,
      height: 800,
    },
  },
  providers: {
    title: "Find models for your sessions",
    body: "Focus on your craft.",
    cta: { label: "Get started", href: "/providers" },
    image: {
      src: "/home/audience-providers.jpg",
      alt: "A beauty practitioner in professional working attire, holding treatment tools",
      width: 1200,
      height: 1801,
    },
  },
};

export const howItWorksTeaser = {
  heading: "Beauty discovery, made simple",
  steps: [
    { number: "1", title: "Discover", body: "Find opportunities matching your interests, location and availability." },
    { number: "2", title: "Book", body: "Book once you're happy with the details and meet the requirements." },
    { number: "3", title: "Experience", body: "Attend with clear pricing, expectations and supervision upfront." },
  ],
  // The full stage-labelled (Available now / Pilot / Planned) breakdown
  // lives at /how-it-works (src/content/howItWorksPage.ts) and is
  // deliberately not duplicated here: this is a simplified marketing teaser.
  moreLink: { label: "See the full picture", href: "/how-it-works" },
};

// Heading/body text for these four cards is pulled directly from
// standardsPage.principles (src/content/standards.ts) by the component, not
// duplicated here, so the homepage teaser can never drift from the full
// standard. intro below is adapted from standardsPage.intro.
export const modelCareStandardTeaser = {
  eyebrow: "Our standards",
  heading: "Beauty opportunities. Without the guesswork.",
  intro: "Our own standard for how providers we recruit should treat Chi Chis — not an independent certification.",
  principleHeadings: ["Transparent pricing", "Clear disclosure", "Informed, separate consent", "A way to complain"],
  moreLink: { label: "Read the full standard", href: "/standards" },
};

// Adapted from brandsPage.intro/pilot (src/content/brands.ts): framed as an
// invitation to a founding pilot, not an established service. No traction or
// partnership claims beyond what brandsPage itself already states.
export const brandsTeaser = {
  eyebrow: "Professional brand partnerships",
  heading: "Your expertise. Our model network.",
  body: "Inviting a small number of beauty brands and manufacturers to shape our first recruitment partnerships — early-stage, no live service yet.",
  cta: { label: "Explore partnerships", href: "/brands" },
};

// Replaces the old earlyAccess export. Buttons reuse hero.ctaModel /
// hero.ctaProvider rather than duplicating the same href/label pair.
export const finalCta = {
  headline: "Your next beauty opportunity starts here.",
  disclosure: "LOTACHI is in early access and not yet trading. Join from anywhere as we pilot in London.",
};
