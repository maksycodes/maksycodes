import { ctas } from "./global";

// /for-models: the consumer acquisition page. Benefit-led and short: detail
// lives in expandable sections, the FAQ, /how-it-works and /standards rather
// than repeated here. Content rules (CLAUDE.md, DECISIONS.md):
// - Joining is 18+, by self-declaration. Never "any age".
// - Paying the provider directly is a pilot arrangement, not a permanent one.
// - Clinical responsibility sits with the provider. LOTACHI's role is the
//   marketplace: the standard, the information shared and provider participation.
// - No prescription-only medicines named or implied in the categories.
// - Category tiles are examples, not live listings, and come from the shared
//   taxonomy.
export const forModelsPage = {
  // The layout adds ": LOTACHI", so the title doesn't repeat the brand.
  metaTitle: "For Models: Free and Discounted Beauty Treatments",
  metaDescription:
    "Be the treatment model for free and discounted hair, skincare, makeup, nails and aesthetics sessions. No modelling experience needed. Free to register, 18+.",

  hero: {
    eyebrow: "For models",
    headingBefore: "Try something new in beauty, ",
    headingEmphasis: "for less",
    headingAfter: ".",
    lead: "Be the treatment model for free and discounted hair, skincare, makeup, nails and aesthetics sessions. No experience, particular look or following needed. Free to register, 18+.",
    secondaryLabel: "See how it works",
    secondaryHref: "#journey",
    photoAlt: "Three Chi Chis with different hair textures and skin tones, laughing together with their arms around each other",
  },

  why: {
    heading: "Why join LOTACHI?",
    // Follows the founder's Chi Chi definition (20 Dec), in short form.
    intro: "As a Chi Chi, you get free or discounted treatments by taking part in professional training, demonstrations, portfolio sessions or new service development.",
    // The founder's four core benefits (audit, 19 Dec), without decorative numbering.
    items: [
      { heading: "Beauty for less", body: "Free or reduced model prices." },
      { heading: "Know before you agree", body: "Price, practitioner, supervision and photo use, upfront." },
      { heading: "Your choice, always", body: "You never have to accept." },
      { heading: "Help professionals grow", body: "Support their training, services and portfolios." },
    ],
  },

  community: {
    headingBefore: "Every Chi Chi is ",
    headingEmphasis: "welcome",
    headingAfter: ".",
    body: "Adults 18+ of every skin tone, hair texture, size, gender and background. Treatment modelling, not fashion modelling.",
  },

  // Category tiles come from the shared taxonomy (src/content/taxonomy.ts),
  // so the nine categories match the homepage and both registration forms.
  // Each tile goes straight to the join form with that category preselected.
  opportunities: {
    heading: "From hair to aesthetics.",
    note: "Pick one to start your registration. Examples, not live listings.",
  },

  journey: {
    heading: "How it works.",
    steps: [
      { status: "now" as const, heading: "Register as a model", body: "Free, from anywhere. It books nothing yet." },
      { status: "pilot" as const, heading: "We'll match you by hand", body: "In and around London and Essex, once matching starts." },
      {
        status: "pilot" as const,
        heading: "Attend",
        body: "Any price is paid to the provider, not LOTACHI, during the pilot.",
      },
      { status: "planned" as const, heading: "Browse and book on LOTACHI", body: "The marketplace is in development." },
    ],
    link: { label: "How it works in detail", href: "/how-it-works" },
  },

  care: {
    eyebrow: "The Model Care Standard",
    headingBefore: "Your care, ",
    headingEmphasis: "written down",
    headingAfter: ".",
    intro: "Every LOTACHI model deserves the same dignity, respect and standard of care, regardless of the price they pay or the purpose of the session. Pilot providers agree to it in writing.",
    disclosure: {
      summary: "What a provider should tell you before you agree",
      items: [
        "Who will treat you: a student or trainee, newly qualified or experienced.",
        "Whether they're supervised, by whom, in what role, and whether the supervisor is in the room.",
        "The full price, including add-ons.",
        "Whether photos or video are wanted, what for, who will see them and whether your face would be shown. Promotional use needs your separate consent.",
        "Their cancellation terms and aftercare.",
      ],
      note: "If anything is missing, ask before you agree. You don't have to go ahead.",
    },
    responsibilities: {
      summary: "Who's responsible for what",
      provider: {
        heading: "Your provider",
        items: [
          "Consultation and any patch test",
          "Deciding whether a treatment suits you",
          "Treatment consent, and separate photo consent",
          "The treatment itself, and supervising trainees",
          "Aftercare and treatment concerns",
        ],
      },
      lotachi: {
        heading: "LOTACHI",
        items: [
          "Setting the Model Care Standard",
          "The information we share about an opportunity",
          "Reviewing concerns about a provider on LOTACHI",
          "Pausing or removing a provider's opportunities, where needed",
        ],
      },
      note: "LOTACHI doesn't diagnose, judge suitability, treat or investigate clinical negligence.",
    },
    yourPart: "Before any treatment, tell the provider about recent treatments, medicines or skin conditions, even if they don't ask.",
    primaryCta: { label: "Read the standard", href: "/standards" },
  },

  faqHeading: "Questions Chi Chis ask",
  // The three questions most Chi Chis ask first. Everything else is on /faq,
  // so nothing is kept here that the page doesn't show.
  faqs: [
    {
      question: "Why are treatments free or discounted?",
      answer:
        "Because the provider needs a real person to work on: to train, practise a new service, run a demonstration or build a portfolio. You give your time as their treatment model, and the treatment is free or at a reduced model price.",
    },
    {
      question: "Do I get paid?",
      answer:
        "No. Being a Chi Chi means receiving a service, often free or discounted, not getting paid. This can vary by opportunity, so always check what's on offer.",
    },
    {
      question: "Will providers take photos or video of me?",
      answer:
        "It depends on the opportunity. Photos might be for private treatment records, training or assessment, teaching, a portfolio or promotion. The provider should tell you before you agree what they're for, who will see them and whether your face would be identifiable. Agreeing to a treatment never means agreeing to promotional photos or video, and you don't need photos to register.",
    },
  ],

  closing: {
    heading: "Join the movement. Become a Chi\u00a0Chi.",
    body: "Register and tell us what you'd like to try.",
    note: "Free to register, 18+, from anywhere. Areas with more registrations become stronger candidates for launch.",
  },

  cta: ctas.chiChi,
  // Used once "Chi Chi" has been introduced on the page (the closing band).
  ctaCommunity: ctas.chiChiCommunity,
};
