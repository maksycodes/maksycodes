// Homepage copy.

import type { OpportunityListing } from "@/types/opportunity";

export const hero = {
  eyebrow: "A new way to discover beauty",
  headlineLines: [
    "Free and discounted treatments",
    "from supervised students and",
    "newly qualified practitioners.",
  ],
  explainer:
    "Discover hair, beauty and aesthetics treatments in one place in London, with clear pricing and supervision every time.",
  // Carries forward the inclusion principle that used to live in
  // chiChiHowItWorks.intro / transparency.appearanceNote (both retired from
  // the homepage, see below): joining never requires photos, and there's no
  // particular look, age or skin type needed.
  note: "Free to join. No photos required, any age, look or skin type. London early access.",
  ctaModel: { label: "Join London Early Access", href: "/models" },
  ctaProvider: { label: "Become a Founding Provider", href: "/providers" },
  ctaHowItWorks: { label: "How It Works", href: "/how-it-works" },
  photo: {
    src: "/home/hero-editorial.jpg",
    alt: "An aspirational editorial beauty portrait of a woman in natural light",
    width: 1067,
    height: 1600,
  },
};

export const founderHome = {
  eyebrow: "Who we are",
  heading: "Founded by Amaka Ananti.",
  body: "LOTACHI is being built from first-hand experience of the fragmented way model opportunities are currently discovered and managed, after taking part in them herself, and hearing the same story from tutors, academies, clinics and salons.",
  photo: { src: "/founder-amaka.jpg", alt: "Amaka Ananti, founder of LOTACHI" },
  linkedinUrl: "https://uk.linkedin.com/in/amaka-ananti",
  tradingStatus: "LOTACHI is not yet trading, pre-launch.",
  cta: { label: "Read more about LOTACHI", href: "/about" },
};

export const whereWeAre = {
  eyebrow: "Where we are",
  heading: "Where we are right now.",
  signupCountTemplate: "{count} Chi Chis have joined early access",
  stat: "One London college advertised 129 model spaces across 36 sessions in November 2026: a glimpse of the demand Chi Chis can tap into.",
  // No provider quote yet — add one here (with an `attribution`) once a
  // real, anonymised quote exists, and wire it back into
  // WhereWeAreSection.tsx. Deliberately not shipping a placeholder card.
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
  heading: "Your next treatment discovery",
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
  heading: "Beauty meets opportunity",
  chiChis: {
    title: "For Chi Chis",
    body: "Discover more. Spend less.",
    cta: { label: "Become a Chi Chi", href: "/for-models" },
    image: {
      src: "/home/audience-chi-chis.jpg",
      alt: "A Chi Chi having her hair styled in a salon",
      width: 1200,
      height: 800,
    },
  },
  // No real photo of a training/provider-education scene was found after
  // several search passes, so this panel uses a textured ink treatment
  // instead of a stock substitute: see BeautyMeetsOpportunitySection.tsx.
  providers: {
    title: "For providers",
    body: "Find models. Focus on your craft.",
    cta: { label: "Partner with LOTACHI", href: "/providers" },
  },
};

export const howItWorksTeaser = {
  heading: "Beauty discovery, made simple",
  steps: [
    { number: "1", title: "Discover", body: "Find opportunities that match your interests, location and availability." },
    { number: "2", title: "Connect", body: "Apply for an opportunity that interests you and join the early access list." },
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
    "LOTACHI is in early access and not yet trading. Join now to be part of the founding Chi Chi and provider community in London.",
};
