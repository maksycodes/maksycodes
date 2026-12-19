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
  metaTitle: "Become a LOTACHI Model: Free and Discounted Beauty Treatments",
  metaDescription:
    "Free to register for adults 18+, with no modelling experience needed. Be the treatment model for free and discounted hair, skincare, makeup, nails, lashes, brows, aesthetics and massage sessions with academies, educators and qualified professionals.",

  hero: {
    eyebrow: "For models",
    headingBefore: "Try something new in beauty, ",
    headingEmphasis: "for less",
    headingAfter: ".",
    lead: "Be the treatment model for free and discounted hair, beauty, skincare, makeup, nails and aesthetics sessions. No modelling experience or particular look needed. Free to register for adults 18+.",
    secondaryLabel: "See how it works",
    secondaryHref: "#journey",
    photoAlt: "Three Chi Chis with different hair textures and skin tones, laughing together with their arms around each other",
  },

  why: {
    heading: "Why join LOTACHI?",
    intro: "Joining makes you a Chi Chi: a member of the LOTACHI community who accesses beauty opportunities by becoming a treatment model for beauty professionals, educators or brands.",
    // The founder's four core benefits (audit, 19 Dec), without decorative numbering.
    items: [
      { heading: "Discover beauty opportunities for less", body: "Free or reduced model prices, set by the provider." },
      { heading: "Know what to expect before agreeing", body: "Price, practitioner and supervision, shared upfront." },
      { heading: "Choose opportunities that interest you", body: "Pick your categories. You never have to accept." },
      {
        heading: "Support professionals as they grow",
        body: "Help students and qualified professionals develop their skills, services and portfolios.",
      },
    ],
  },

  community: {
    headingBefore: "Every Chi Chi is ",
    headingEmphasis: "welcome",
    headingAfter: ".",
    body: "Adults 18+ of every skin tone, hair texture, size, gender and background. You don't need to be a fashion or commercial model: no modelling experience or particular look needed.",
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
      { status: "now" as const, heading: "Register as a model", body: "Free, from anywhere. It doesn't book a treatment." },
      { status: "pilot" as const, heading: "We match you by hand", body: "In and around London and Essex." },
      { status: "pilot" as const, heading: "See the details, then decide", body: "Price, practitioner and supervision first." },
      {
        status: "pilot" as const,
        heading: "Attend",
        body: "If there's a price, you pay the provider, not LOTACHI. A pilot arrangement that may change.",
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
    intro: "Every pilot provider agrees to our written standard.",
    disclosure: {
      summary: "What a provider should tell you before you agree",
      items: [
        "Who will treat you: a student or trainee, newly qualified or experienced.",
        "Whether they're supervised, by whom, in what role, and whether the supervisor is in the room.",
        "The full price, including add-ons.",
        "Whether photos or video are wanted, what for, and whether your face would be shown. That consent is always separate.",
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
        "It depends on the opportunity: some involve photos or video, many don't. If they do, the provider should tell you upfront, say what they're for and whether your face would be identifiable, and ask for your agreement separately from the treatment itself. You never need photos to join.",
    },
    {
      question: "Are trainees supervised?",
      answer:
        "Supervision is the provider's responsibility. Under our Model Care Standard, they should tell you before you agree whether the person treating you is supervised, by whom and in what role. If it isn't clear, ask, and don't go ahead until you're comfortable.",
    },
  ],

  closing: {
    heading: "Join the movement. Become a Chi\u00a0Chi.",
    body: "Register as a LOTACHI model and tell us what you'd like to try.",
    note: "Free to register, for adults 18+, wherever you are. The more people register in an area, the more it helps us prioritise it, alongside provider availability and operational readiness.",
  },

  cta: ctas.chiChi,
  // Used once "Chi Chi" has been introduced on the page (the closing band).
  ctaCommunity: ctas.chiChiCommunity,
};
