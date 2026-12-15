import { standardsPage } from "./standards";

// A trimmed, on-page teaser of the full Model Care Standard (see
// standards.ts) — reuses that file's wording so the two pages never drift,
// rather than restating the commitments from scratch.
function standardPrinciple(heading: string) {
  const match = standardsPage.principles.find((p) => p.heading === heading);
  if (!match) throw new Error(`Standard principle not found: ${heading}`);
  return match;
}

export const forModelsPage = {
  metaTitle: "For Chi Chis: Discounted Model Opportunities Explained",
  metaDescription: "What a Chi Chi is, what taking part in a LOTACHI model opportunity means, and what to expect.",
  eyebrow: "For Chi Chis · Free to join",
  heading: "What being a Chi Chi means.",
  intro: "A Chi Chi is anyone looking for a free or discounted model opportunity. You're one from the moment you join.",
  facts: ["No photos required", "No particular look, age or skin type", "Join from anywhere"],
  takingPart: {
    heading: "What taking part looks like",
    body: "A practical session run by a provider: sometimes free, sometimes at a reduced price. You're the person the treatment is done on.",
    kindsLabel: "It could be",
    kinds: ["A training session", "An assessment", "A demonstration", "A portfolio treatment"],
  },
  groups: [
    {
      label: "Why it's free or discounted",
      items: [
        {
          heading: "Why providers need you",
          body: "Training academies, independent hairdressers, and other beauty professionals all need real people to practise on, assess against, build a portfolio with, or create content with — that's why opportunities are often free or discounted.",
        },
        {
          heading: "What 'free', 'discounted' and 'model price' mean",
          body: "These terms are set by the provider, not LOTACHI. 'Free' means no charge; 'discounted' or 'model price' means a reduced rate, because the session is part of someone's training or assessment.",
        },
      ],
    },
    {
      label: "Before you go",
      items: [
        {
          heading: "How eligibility works",
          body: "Each opportunity may have its own requirements — hair length, skin type or availability. The provider sets and checks these, not LOTACHI; you may be asked for more detail once you express interest.",
        },
        {
          heading: "Photos, video and media consent",
          body: "Agreeing to a treatment isn't agreeing to be photographed or filmed. If a provider wants photos or video, the listing says what for (training records, portfolio, social media, etc.) and whether your face would be identifiable — always its own separate consent, never assumed from booking.",
        },
        {
          heading: "Cancellations and short notice",
          body: "Cancellation policies are set by each provider. Some opportunities come up at short notice, so tell us how much notice suits you when you join the waitlist.",
        },
      ],
    },
    {
      label: "On the day, and after",
      items: [
        {
          heading: "Provider responsibility",
          body: "The provider you attend is responsible for consultation, consent, suitability and delivering the service. LOTACHI's role is to help you discover and connect with opportunities.",
        },
        {
          heading: "Aftercare and support",
          body: "Once bookings exist, written aftercare from your provider will be attached and stay accessible, along with a way to contact them with any concern — always from the provider, never LOTACHI.",
        },
      ],
    },
  ],
  safetyBasics: {
    eyebrow: "Safety basics",
    lines: [
      "Always attend in person at the provider's stated location, ask if anything is unclear, and raise concerns directly.",
    ],
    emphasis: "If something feels wrong, you're not obliged to go ahead.",
  },
  modelCareStandard: {
    eyebrow: "What you can expect",
    heading: "The Model Care Standard",
    intro: standardsPage.intro,
    principles: [
      standardPrinciple("Transparent pricing"),
      standardPrinciple("Clear disclosure"),
      standardPrinciple("Informed, separate consent"),
      standardPrinciple("A way to complain"),
    ],
    cta: { label: "Read the full standard", href: "/standards" },
    disclaimer: standardsPage.status.body,
  },
  faqIntro: {
    eyebrow: "FAQ",
    heading: "Questions Chi Chis ask",
    body: "Can't find what you need here?",
    cta: { label: "Contact us", href: "/contact" },
  },
  faqGroups: [
    {
      label: "Money",
      questions: ["Do I get paid?", "Are opportunities free?", "Do I pay LOTACHI for an opportunity?", "Who do I pay?"],
    },
    {
      label: "Photos and how you look",
      questions: [
        "Do I need to be photographed?",
        "Do I need to look a certain way?",
        "Will I have to provide photos when I sign up?",
        "Will providers take photos or video of me during my opportunity?",
        "Can providers say what hair or skin type they're looking for?",
      ],
    },
    {
      label: "The treatment",
      questions: [
        "Who performs the treatment/service?",
        "Are trainees supervised?",
        "How do I know if I am suitable?",
        "Can I book multiple opportunities?",
      ],
    },
    {
      label: "Taking part",
      questions: [
        "What if I need to cancel?",
        "Can I join if I only want hair opportunities?",
        "How do I get aftercare or support after my opportunity?",
      ],
    },
  ],
  joinBand: {
    headlineLines: ["Become a founding", "Chi Chi."],
    headlineEmphasisIndex: 1,
    body: "We're piloting in London first. Registration is free and open worldwide, so we know where to go next.",
    photo: { src: "/home/audience-chi-chis.jpg", alt: "Three friends with different hair textures laughing together" },
    emailLabel: "Email address",
    emailPlaceholder: "you@email.com",
    cityLabel: "Your city",
    cityPlaceholder: "e.g. Manchester, Lagos",
    ctaLabel: "Join free",
  },
  faqs: [
    {
      question: "Do I get paid?",
      answer:
        "No. Being a Chi Chi means receiving a service, often free or discounted, rather than being paid, though this can vary by opportunity, so always check what's on offer.",
    },
    {
      question: "Do I need to be photographed?",
      answer:
        "No. Photos are never required to join. Some opportunities (portfolio or content work) may involve photos, but that's always disclosed upfront and asked for as separate consent — you're never assumed to agree.",
    },
    {
      question: "Do I need to look a certain way?",
      answer:
        "No. Any age, look or skin type can join. Individual opportunities may look for specific hair or skin types — the provider decides suitability for their own listing — but there's no general appearance requirement to join.",
    },
    {
      question: "Are opportunities free?",
      answer:
        "Not always. Some opportunities are free, others are discounted or priced at a 'model rate'. Pricing is set by the individual provider.",
    },
    {
      question: "Who performs the treatment/service?",
      answer:
        "This varies by opportunity. It may be a student, a newly qualified professional or an experienced practitioner building a portfolio. The listing should make this clear.",
    },
    {
      question: "Are trainees supervised?",
      answer:
        "Supervision arrangements are set and managed by each provider. Ask the provider directly if you'd like to understand their specific arrangements.",
    },
    {
      question: "How do I know if I am suitable?",
      answer:
        "The provider assesses suitability for their specific opportunity. LOTACHI does not make this decision. You may be asked follow-up questions once you express interest.",
    },
    {
      question: "Can I book multiple opportunities?",
      answer:
        "Once the platform is live, you'll be able to express interest in more than one opportunity, subject to each provider's availability.",
    },
    {
      question: "What if I need to cancel?",
      answer:
        "Cancellation policies are set by each provider. Check the details of the specific opportunity, and let the provider know as early as you can.",
    },
    {
      question: "Can I join if I only want hair opportunities?",
      answer:
        "Yes. You can select just the categories you're interested in, and we'll aim to only send you relevant opportunities where possible.",
    },
    {
      question: "Will I have to provide photos when I sign up?",
      answer:
        "Not at this early-access stage. Some individual opportunities may ask for photos later, only where relevant to that specific opportunity.",
    },
    {
      question: "Will providers take photos or video of me during my opportunity?",
      answer:
        "Only where the listing says so, with your separate agreement — different from agreeing to the treatment itself. The listing states what any photos are for (training records, portfolio, social media) and whether your face would be identifiable.",
    },
    {
      question: "How do I get aftercare or support after my opportunity?",
      answer:
        "Once bookings exist, the provider's written aftercare instructions will be attached to your booking, with a way to contact them about any concern — always from the provider, never LOTACHI.",
    },
    {
      question: "Can providers say what hair or skin type they're looking for?",
      answer:
        "Yes. A provider may state characteristics they're seeking or equipped to work with — a hair or skin type, for example — so you can see whether an opportunity is a likely fit before you apply.",
    },
    {
      question: "Do I pay LOTACHI for an opportunity?",
      answer:
        "No. During the pilot, if an opportunity has a price, you pay the provider directly. LOTACHI doesn't take payment for opportunities.",
    },
    {
      question: "Who do I pay?",
      answer:
        "The provider, directly, if the opportunity has a price. LOTACHI doesn't take payment for treatments during the pilot.",
    },
  ],
  cta: { label: "Join Early Access", href: "/models" },
};
