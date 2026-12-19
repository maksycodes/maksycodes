import { ctas } from "./global";

// /for-models: the consumer acquisition page. Benefit-led and short: detail
// lives in expandable sections, the FAQ, /how-it-works and /standards rather
// than repeated here. Content rules (CLAUDE.md, DECISIONS.md):
// - Joining is 18+, by self-declaration. Never "any age".
// - Paying the provider directly is a pilot arrangement, not a permanent one.
// - Clinical responsibility sits with the provider. LOTACHI's role is the
//   marketplace: the standard, the information shared and provider participation.
// - No prescription-only medicines named or implied in the categories.
// - Category tiles are examples, not live listings.
export const forModelsPage = {
  metaTitle: "Become a Chi Chi: Free and Discounted Beauty Model Opportunities",
  metaDescription:
    "Free to join for adults 18+. Be the model for free and discounted hair, beauty, skincare, makeup, nails and aesthetics sessions with academies, educators and qualified professionals.",

  hero: {
    eyebrow: "For models",
    headingBefore: "Try something new in beauty, ",
    headingEmphasis: "for less",
    headingAfter: ".",
    lead: "Be the model for free and discounted hair, beauty, skincare, makeup, nails and aesthetics sessions. Free to join for adults 18+.",
    secondaryLabel: "See how it works",
    secondaryHref: "#journey",
    photoAlt: "Three Chi Chis with different hair textures and skin tones, laughing together with their arms around each other",
  },

  why: {
    heading: "Why join LOTACHI?",
    intro: "Joining LOTACHI means becoming a Chi Chi, part of a movement of people who want to feel good for less.",
    items: [
      { number: "01", heading: "Try something new for less", body: "Free or reduced model prices, set by the provider." },
      { number: "02", heading: "Help someone grow", body: "Students, qualified professionals, artists and educators all need real people." },
      { number: "03", heading: "Know before you say yes", body: "Price, practitioner and supervision, shared upfront." },
      { number: "04", heading: "Choose what suits you", body: "Pick your categories. You never have to accept." },
    ],
  },

  community: {
    headingBefore: "Every Chi Chi is ",
    headingEmphasis: "welcome",
    headingAfter: ".",
    body: "Adults 18+ of every skin tone, hair texture, size, gender and background. No particular look needed.",
  },

  opportunities: {
    heading: "From hair to aesthetics.",
    note: "Examples, not live listings.",
    categories: [
      {
        label: "Hair",
        image: { src: "/home/category-hair.jpg", alt: "A stylist blow-drying a client's curly hair against a pink backdrop", position: "50% 50%" },
      },
      {
        label: "Beauty",
        image: { src: "/home/category-lashes-brows.jpg", alt: "A technician applying lash extensions with tweezers", position: "50% 40%" },
      },
      {
        label: "Skincare",
        image: { src: "/home/category-skin.jpg", alt: "A client reclined wearing a sheet face mask during a skin treatment", position: "50% 50%" },
      },
      {
        label: "Makeup",
        image: { src: "/for-models/opportunity-makeup.jpg", alt: "A makeup artist brushing highlighter onto a client's cheek", position: "30% 50%" },
      },
      {
        label: "Nails",
        image: { src: "/home/category-nails.jpg", alt: "A nail technician's gloved hands resting over a client's freshly polished red nails", position: "50% 50%" },
      },
      {
        label: "Aesthetics",
        image: { src: "/home/category-aesthetics.jpg", alt: "A client reclined receiving a supervised facial treatment", position: "60% 50%" },
      },
    ],
  },

  journey: {
    heading: "How it works.",
    steps: [
      { status: "now" as const, heading: "Join early access", body: "Free, from anywhere." },
      { status: "pilot" as const, heading: "We match you by hand", body: "In and around London." },
      { status: "pilot" as const, heading: "See the details, then decide", body: "Price, practitioner and supervision first." },
      {
        status: "pilot" as const,
        heading: "Attend",
        body: "If there's a price, you pay the provider, not LOTACHI. A pilot arrangement that may change.",
      },
      { status: "planned" as const, heading: "Browse and book on LOTACHI", body: "" },
    ],
    link: { label: "How it works in detail", href: "/how-it-works" },
  },

  care: {
    eyebrow: "The Model Care Standard",
    headingBefore: "Your care, ",
    headingEmphasis: "written down",
    headingAfter: ".",
    intro: "Every pilot provider agrees to our written standard. It's not an accreditation, and it's still evolving.",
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
    medical: "Hurt or unwell after a treatment? Get medical help first (999, or NHS 111 in the UK), then tell the provider.",
    primaryCta: { label: "Read the standard", href: "/standards" },
  },

  faqHeading: "Questions Chi Chis ask",
  faqs: [
    {
      question: "Do I get paid?",
      answer:
        "No. Being a Chi Chi means receiving a service, often free or discounted, not getting paid. This can vary by opportunity, so always check what's on offer.",
    },
    {
      question: "Do I need to be photographed?",
      answer:
        "No. You never need photos to join. Some opportunities (portfolio or content work) may involve them, but that's always disclosed upfront, with separate consent. You're never assumed to agree.",
    },
    {
      question: "Do I need to look a certain way?",
      answer:
        "No. If you're 18 or over, any look, skin tone or hair type is welcome. Some opportunities look for specific hair or skin types (the provider decides that for their own listing), but there's no general requirement to join.",
    },
    {
      question: "Are opportunities free?",
      answer:
        "Not always. 'Free' means no charge. 'Discounted' or 'model price' means a reduced rate, because the session is part of training, a portfolio or a demonstration. The provider sets the terms.",
    },
    {
      question: "Who performs the treatment/service?",
      answer:
        "It varies. It could be a student or trainee, a newly qualified professional, an experienced professional adding a service or building a portfolio, or an educator running a demonstration. The provider should tell you which before you agree.",
    },
    {
      question: "Are trainees supervised?",
      answer:
        "Supervision is the provider's responsibility. Under our Model Care Standard, they should tell you before you agree whether the person treating you is supervised, by whom and in what role. If it isn't clear, ask, and don't go ahead until you're comfortable.",
    },
    {
      question: "How do I know if I am suitable?",
      answer:
        "The provider assesses suitability for their own opportunity, not LOTACHI. Each opportunity can have its own requirements, such as hair length or skin type, and you might get follow-up questions once you show interest.",
    },
    {
      question: "Can I book multiple opportunities?",
      answer:
        "Online booking is planned, not built yet. During the pilot you can take part in more than one opportunity, subject to each provider's availability.",
    },
    {
      question: "What if I need to cancel?",
      answer:
        "Each provider sets their own cancellation policy. Check the opportunity's details and let them know as early as you can. Some opportunities come up at short notice, so you can tell us how much notice works for you when you join.",
    },
    {
      question: "Can I join if I only want hair opportunities?",
      answer: "Yes. Pick just the categories you're interested in, and we'll aim to only send relevant opportunities.",
    },
    {
      question: "Will I have to provide photos when I sign up?",
      answer: "Not at this early-access stage. Some opportunities may ask for photos later, only where relevant.",
    },
    {
      question: "Will providers take photos or video of me during my opportunity?",
      answer:
        "Only if the provider tells you upfront and you agree separately, apart from agreeing to the session itself. They should say what any photos are for (training records, portfolio, social media) and whether your face would be identifiable.",
    },
    {
      question: "How do I get aftercare or support after my opportunity?",
      answer:
        "Aftercare comes from your provider, who should explain it before the session and give you a way to reach them about any concern with the treatment. If you have a concern about how a provider behaved on LOTACHI, you can also raise it with us.",
    },
    {
      question: "Can providers say what hair or skin type they're looking for?",
      answer:
        "Yes. A provider can state what they're looking for (a hair or skin type, say) so you can see if an opportunity's a likely fit before you apply.",
    },
    {
      question: "Do I pay LOTACHI for an opportunity?",
      answer:
        "Not during the pilot. If an opportunity has a price, you pay the provider directly, and LOTACHI doesn't take payment for opportunities. This is a pilot arrangement and may change as LOTACHI develops.",
    },
    {
      question: "Who do I pay?",
      answer:
        "During the pilot, you pay the provider directly if there's a price. LOTACHI doesn't take payment for opportunities during the pilot. This arrangement may change as LOTACHI develops.",
    },
  ],

  closing: {
    heading: "Join the movement. Become a Chi\u00a0Chi.",
    body: "Register for early access and tell us what you'd like to try.",
    note: "Free to join, for adults 18+, wherever you are.",
  },

  cta: ctas.chiChi,
};
