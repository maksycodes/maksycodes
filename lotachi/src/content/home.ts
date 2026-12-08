// Homepage copy.

import type { OpportunityListing } from "@/types/opportunity";

export const hero = {
  eyebrow: "Early access",
  headlineLines: ["Free and discounted treatments."],
  explainer:
    "Discover hair, beauty and aesthetics opportunities as a treatment model, with clear pricing and details on who'll perform your treatment.",
  // Carries forward the inclusion principle that used to live in
  // chiChiHowItWorks.intro / transparency.appearanceNote (both retired from
  // the homepage, see below): joining never requires photos, and there's no
  // particular look, age or skin type needed.
  note: "Free to join, from anywhere. No photos required, any age, look or skin type. Our pilot starts in London — join from anywhere to hear when LOTACHI comes to your area.",
  ctaModel: { label: "Join the early access list", href: "/models" },
  ctaProvider: { label: "Become a founding provider", href: "/providers" },
  // Two derived layers from the same original photograph (hero-editorial.jpg,
  // real stock photography — not generated): a blurred, darkened backdrop,
  // and the subject isolated onto a transparent background (produced with
  // the Apache-2.0-licensed U^2-Net model, not a proprietary/non-commercial
  // one), so the two can move at different speeds for the parallax effect.
  backgroundPhoto: {
    src: "/home/hero-background.jpg",
    width: 1067,
    height: 1600,
  },
  subjectPhoto: {
    src: "/home/hero-subject-cutout.png",
    alt: "An aspirational editorial beauty portrait of a woman in natural light",
    width: 594,
    height: 860,
  },
};

export const founderHome = {
  eyebrow: "Meet our founder",
  heading: "Beauty, possibility and a little more choice.",
  body: [
    "Founded by Amaka Ananti, a software engineer and former professional makeup artist, LOTACHI grew out of a personal journey with skincare, self-care and discovering more accessible beauty experiences.",
    "After experiencing first-hand how difficult it could be to find the right opportunities, Amaka set out to build something better, for the people seeking them and the professionals who make them possible.",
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
  heading: "A world of opportunities, waiting to be discovered.",
  intro:
    "Model opportunities are scattered across provider websites, social media and private communities. LOTACHI is building one clearer place to discover them.",
  statement: "One London training college advertised 129 model spaces across 36 sessions in eight days.",
  sourceNote: "17 to 24 November 2026. Not LOTACHI listings, bookings or confirmed unfilled spaces.",
};

export const whereWeAreToday = {
  eyebrow: "Where we are today",
  heading: "Building something better, together.",
  body: "We're building a global community connecting people with beauty opportunities. Our journey begins in London and the surrounding areas, but our vision goes much further — wherever you are, join us and help shape where LOTACHI goes next.",
  checklist: [
    "Early-access registrations open worldwide",
    "Founding provider enquiries open worldwide",
    "Professional brand partnership enquiries open worldwide",
    "Initial pilot operating in and around London",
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
  heading: "Example opportunities",
  moreLink: { label: "See more examples", href: "/how-it-works" },
  // Sits directly beneath the examples, right where a visitor would be
  // asking exactly this about a £40 treatment: who performs it and what
  // supervision applies. Links to the full standard rather than repeating
  // it, since supervision level varies by listing (student vs newly
  // qualified practitioner) and can't be guaranteed as a blanket claim.
  standardsLink: { label: "See who'll perform your treatment and what supervision applies", href: "/standards" },
  // Four of the six exampleOpportunities above, matched to the four photos
  // sourced for this section. Deliberately not all free (one is £40): an
  // all-free preview read as unrealistic in review.
  items: [
    {
      opportunityId: "example-beauty-chemical-peel",
      image: {
        src: "/home/opportunity-chemical-peel.jpg",
        alt: "A Chi Chi receiving a supervised chemical peel treatment",
        width: 667,
        height: 1000,
      },
    },
    {
      opportunityId: "example-hair-urgent-colour",
      image: {
        src: "/home/opportunity-balayage.jpg",
        alt: "A Chi Chi receiving a supervised balayage colour correction",
        width: 1120,
        height: 1400,
      },
    },
    {
      opportunityId: "example-aesthetics-microneedling",
      image: {
        src: "/home/opportunity-microneedling.jpg",
        alt: "Gloved hands holding a microneedling pen device used in a supervised treatment",
        width: 1067,
        height: 1600,
      },
    },
    {
      opportunityId: "example-aesthetics-lip-filler",
      image: {
        src: "/home/opportunity-lip-filler.jpg",
        alt: "A practitioner's gloved hand administering a supervised Russian lip filler treatment",
        width: 900,
        height: 1600,
      },
    },
  ],
};

export const beautyMeetsOpportunity = {
  heading: "For beauty explorers. For providers.",
  // "Chi Chi" isn't introduced until visitors already understand the role
  // (the hero already says "as a treatment model"), so this intro and both
  // card titles below describe the role in plain terms first — the
  // community name can still appear further down the page once it has a
  // clear meaning attached to it.
  subheading:
    "If you're looking for free or discounted treatments, this is for you — and if you run training or clinical sessions, we're building this for you too.",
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
    { number: "1", title: "Discover", body: "Find opportunities that match your interests, location and availability." },
    { number: "2", title: "Book", body: "Book the treatments you want after confirming you're happy and meet the requirements." },
    { number: "3", title: "Experience", body: "Attend with a clear understanding of pricing, expectations and supervision." },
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
  intro:
    "Our own written standard for how every provider we recruit for should treat Chi Chis, not an independent certification scheme.",
  principleHeadings: ["Transparent pricing", "Clear disclosure", "Informed, separate consent", "A way to complain"],
  moreLink: { label: "Read the full standard", href: "/standards" },
};

// Adapted from brandsPage.intro/pilot (src/content/brands.ts): framed as an
// invitation to a founding pilot, not an established service. No traction or
// partnership claims beyond what brandsPage itself already states.
export const brandsTeaser = {
  eyebrow: "Professional brand partnerships",
  heading: "Your expertise. Our model network.",
  body: "We're inviting a small number of professional beauty brands and manufacturers to help shape LOTACHI's first model recruitment partnerships. Early-stage: no live service yet.",
  cta: { label: "Explore partnerships", href: "/brands" },
};

// Replaces the old earlyAccess export. Buttons reuse hero.ctaModel /
// hero.ctaProvider rather than duplicating the same href/label pair.
export const finalCta = {
  headline: "Your next beauty opportunity starts here.",
  disclosure:
    "LOTACHI is in early access and not yet trading. Join now, from anywhere, to be part of the founding Chi Chi and provider community as we pilot in London.",
};
