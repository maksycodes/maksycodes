import { categoryLabels } from "./taxonomy";

// /brands, rebuilt to the founder's brief (19 Dec, item 7): four partnership
// areas, each with an honest status. No brand is named or implied, no
// partnership exists yet, and LOTACHI Audiences is a future, privacy-first
// idea, not a platform. Recruitment fees and brand pricing are never shown.
export const brandsPage = {
  metaTitle: "Brand Partnerships for Beauty Manufacturers and Educators",
  metaDescription:
    "How LOTACHI is building to work with beauty brands, manufacturers and distributors: models for professional education, practitioner networks, sponsored experiences and, later, privacy-first audiences.",
  eyebrow: "Brand partnerships",
  heading: "Connect with the people who shape beauty.",
  // Positioning (founder brief, 20 Dec): not an influencer agency. The value
  // is the connection between consumers, professionals, educators and
  // manufacturers, through real treatments and real education.
  intro:
    "LOTACHI connects consumers, beauty professionals, educators and manufacturers through real treatments and real professional education. Not an influencer agency.",
  // Honest status, shown directly under the hero.
  statusNote: "Early stage: no brand partnerships are in place yet. Each area shows how far along it is.",
  areasHeading: "Four ways to work together",
  // The four partnership models, each with one short illustrative example.
  // Examples are hypothetical: no brand, campaign or result is implied.
  exampleLabel: "For example",
  areas: [
    {
      status: "pilot" as const,
      heading: "Education and training model recruitment",
      body: "Models for product training, certification, workshops and launches, including specialist requirements.",
      example: "A haircare brand needs models with different curl patterns for a colour education day.",
    },
    {
      status: "planned" as const,
      heading: "Practitioner networks",
      body: "Help professionals you've trained, or who use your products, find models.",
      example: "A skincare manufacturer helps practitioners from its peel course find models for their first sessions.",
    },
    {
      status: "exploring" as const,
      heading: "Sponsored opportunities and brand experiences",
      body: "People discover your products through real treatments by professionals, not influencer posts.",
      example: "A cosmetics brand sponsors discounted makeup sessions using its new range.",
    },
    {
      status: "exploring" as const,
      heading: "LOTACHI Audiences",
      body: "Permission-based campaigns for members who've opted in, if and when the community is ready. Aggregated reporting only; no health information used for advertising.",
      example: "An aesthetics brand invites opted-in members in one city to a skincare education evening.",
      note: "Not built. Anyone would be asked separately, and could say no.",
    },
  ] as { status: "pilot" | "planned" | "exploring"; heading: string; body: string; example: string; note?: string }[],
  pilot: {
    heading: "Explore a pilot partnership",
    body: "Our pilot is in and around London and Essex. We're happy to talk to brands anywhere, without promising a service in your market.",
    cta: { label: "Discuss a brand partnership", href: "#brand-form" },
  },
  disclaimer:
    "LOTACHI doesn't deliver treatments, prescribe medicines or assess clinical suitability. Providers and brands remain responsible for their own clinical assessment, consent, supervision and regulatory compliance. Commercial terms are agreed in writing and remain subject to any rules on referral fees or commissions that apply.",
  formHeading: "Brand Partnership Enquiry",
  formIntro: "Tell us about your organisation and what interests you. Two short steps; it explores interest and doesn't confirm a service.",
  form: {
    organisationTypeOptions: [
      "Manufacturer",
      "Distributor",
      "Professional beauty brand",
      "Consumer beauty brand",
      "Education or training organisation",
      "Other",
    ],
    // Consumer brands rarely run practitioner education, so they skip that question.
    consumerBrandOption: "Consumer beauty brand",
    organisationTypeRequiredError: "Please select your organisation type.",
    roleOptions: [
      "Business owner / Director",
      "Brand manager",
      "Marketing manager",
      "Partnerships manager",
      "Education manager",
      "Administrator",
      "Other",
    ],
    countriesServedLabel: "Countries and markets served",
    countriesServedIntro: "Which countries or markets do you currently operate or deliver training in?",
    countriesServedRequiredError: "Please add at least one country or market.",
    countriesServedPlaceholder: "Start typing a country",
    trainingLocationsHeading: "Training and event locations",
    trainingLocationsIntro:
      "If different from the markets above, add the towns or cities where you actually run training, demonstrations or events. Optional: add as many as apply.",
    categoryOptions: categoryLabels,
    educationTypeOptions: [
      "Practical training workshops",
      "Product demonstrations",
      "Certification courses",
      "CPD / ongoing education",
      "Launch events",
      "Online or hybrid training",
      "Other",
    ],
    // Grouped by the four areas on the page.
    partnershipInterestOptions: [
      "Models for training, workshops or masterclasses",
      "Models for demonstrations or launches",
      "Specialist model requirements",
      "Helping practitioners we train find models",
      "Education network partnerships",
      "Product discovery or sampling",
      "Sponsored treatments or branded experiences",
      "Future audience campaigns",
      "Other",
    ],
    partnershipInterestsLegend: "What would you like to explore?",
    currentArrangementsLabel: "How do you currently recruit models for training, demonstrations or events?",
    challengesLabel: "What's the biggest challenge with model recruitment for your training and events?",
    organisationRequiredError: "Please enter your organisation name.",
    pilotInterestLabel: "I'd be interested in exploring a pilot partnership with LOTACHI.",
    privacyAckRequiredError: "Please confirm you've read the Privacy Policy.",
    serviceEmailsNotice: "We'll use your details to reply to this enquiry. We won't add you to anything else unless you tick below.",
    marketingLabel: "Send me occasional LOTACHI news and updates (optional).",
    submitLabel: "Submit partnership enquiry",
    errorMessage: "Something went wrong sending your details. Please try again, or email us directly at",
    // Two variants, same pattern as the model and provider forms: the pilot
    // area gets told the timing is useful, everyone else gets told their
    // enquiry is international demand signal. See BrandForm.tsx.
    successHeadingPilotArea: "Thank you, we've received your partnership enquiry.",
    successBodyPilotArea: "Our pilot runs in and around London and Essex, so the timing helps. We'll be in touch as the programme develops.",
    // Founder decision C (17 Dec): "International Partner Interest", kept
    // distinct from the London founding-provider pilot. No place, pricing
    // or dates are offered.
    successHeadingElsewhere: "Thank you. We've registered your international partner interest.",
    successBodyElsewhere: "London and Essex is our first pilot area, so this isn't a pilot place or an offer. Your details help us plan where LOTACHI goes next, and we'll be in touch.",
  },
};
