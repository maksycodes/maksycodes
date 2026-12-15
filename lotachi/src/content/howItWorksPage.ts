export const howItWorksPage = {
  metaTitle: "How It Works",
  metaDescription: "How LOTACHI connects model opportunities with the right people.",
  eyebrow: "How It Works",
  heading: "From finding a session to aftercare.",
  intro:
    "From finding an opportunity to leaving with clear aftercare, openly and without guesswork. Below: what's true today, and what we're building toward.",

  heroPhoto: {
    src: "/home/opportunity-microneedling.jpg",
    alt: "A gloved practitioner beginning a facial treatment while the client relaxes",
    width: 1200,
    height: 1800,
  },

  // The page's status key: a compact three-way legend (not a fourth
  // "intended experience" card — that's the page's overarching narrative,
  // carried by this heading/intro instead). Reused in the stage list below.
  statusLegend: {
    heading: "What you can do today, and what comes later.",
    intro: "We're building LOTACHI in stages. Each step below is marked so you can see what's available now, what's being tested and what's next.",
    disclosure: "Early access is open worldwide. Our initial pilot is operating in and around London. The marketplace is not yet live.",
  },

  // Keep these short: the per-stage detail below carries the nuance
  // (manual/case-by-case, provider-led suitability, direct payment, etc).
  stageLegend: [
    { stage: "available", label: "Available now", body: "Ready for you to use today." },
    { stage: "pilot", label: "Pilot", body: "Being tested with our founding community." },
    { stage: "future", label: "Planned", body: "Part of the experience we're working towards." },
  ],

  stages: [
    {
      number: "01",
      id: "discover",
      title: "Discover",
      tagline: "Find opportunities that match you.",
      intendedExperience:
        "Browse opportunities filtered to your category, location, availability and preferences: free and discounted, training, demonstrations and portfolio work included.",
      todayHeading: "How this works today",
      todayBody:
        "You tell us your category, location, availability and preferences, and providers tell us what they need. We match the two manually; it isn't automated yet.",
      plannedNote: "",
    },
    {
      number: "02",
      id: "connect",
      title: "Connect",
      tagline: "See if you're a potential match, and know who decides.",
      intendedExperience:
        "You'll be told clearly what's being asked for a potential match. Where clinical judgement applies, the provider confirms suitability directly: never LOTACHI, and never from appearance or photos.",
      todayHeading: "How this works today",
      todayBody:
        "LOTACHI surfaces potentially suitable people from what you and the provider told us, manually and case by case. The provider always confirms suitability directly; that decision is never LOTACHI's.",
      plannedNote: "",
    },
    {
      number: "03",
      id: "book",
      title: "Book",
      tagline: "Confirm the opportunity, and know exactly who you pay.",
      intendedExperience:
        "Once matched, pricing is confirmed upfront. Any cost goes straight to the provider; LOTACHI never takes payment for opportunities.",
      todayHeading: "How this works today",
      todayBody: "LOTACHI introduces you and the provider, who confirms directly with you. Payment goes straight to them.",
      plannedNote: "Structured booking and confirmation inside LOTACHI itself.",
    },
    {
      number: "04",
      id: "experience",
      title: "Experience",
      tagline: "Attend with clear expectations, and consent kept separate.",
      intendedExperience:
        "Attend knowing who's responsible and what to expect. Photo or video consent is always asked separately from treatment consent.",
      todayHeading: "How this works today",
      todayBody: "The provider delivers and supervises the session, then confirms your attendance to LOTACHI.",
      plannedNote: "",
    },
    {
      number: "05",
      id: "stay-connected",
      title: "Stay connected",
      tagline: "Know what happens after you leave, and what's coming.",
      intendedExperience:
        "Leave with clear aftercare, a way to reach your provider if a concern comes up, and a record of what you booked.",
      todayHeading: "How this works today",
      todayBody: "",
      plannedNote:
        "Providers will attach their own written aftercare and contact details to each completed booking. That's their responsibility, never LOTACHI's.",
    },
  ],

  note: "Where clinical judgement is involved, LOTACHI calls people 'potentially suitable' or 'potentially eligible'. The final decision always sits with the provider, never from appearance.",

  whatsNext: {
    eyebrow: "Looking ahead",
    heading: "What's next for LOTACHI",
    intro: "Things we're planning. None of them are available yet. What we build next depends on what the pilot teaches us.",
    items: [
      {
        icon: "bell",
        title: "Personalised opportunity alerts",
        body: "Hear about matching opportunities as soon as they come up.",
      },
      {
        icon: "pin",
        title: "Location-based discovery",
        body: "Find opportunities near you, wherever you are.",
      },
      {
        icon: "bookmark",
        title: "Treatment wishlists",
        body: "Save treatments you're interested in for later.",
      },
      {
        icon: "clock",
        title: "Last-minute opportunities",
        body: "Get a heads-up on short-notice slots.",
      },
      {
        icon: "heart",
        title: "Favourite providers",
        body: "Keep track of providers you've had a good experience with.",
      },
      {
        icon: "list",
        title: "Booking management",
        body: "See everything you've booked, past and upcoming, in one place.",
      },
      {
        icon: "calendar",
        title: "Opportunity reminders",
        body: "A reminder so you don't miss a session.",
      },
      {
        icon: "clipboard",
        title: "Aftercare on every booking",
        body: "Clear aftercare and a way to reach your provider, attached to every booking.",
      },
      {
        icon: "star",
        title: "Reviews and feedback",
        body: "Share honest feedback, and read what others found before you book.",
      },
    ],
  },

  forHeading: "Who LOTACHI is for",

  forModels: {
    heading: "For Chi Chis",
    opportunityTypesHeading: "Opportunities may include",
    opportunityTypes: [
      "Free services",
      "Discounted services",
      "Last-minute opportunities",
      "Training sessions",
      "Demonstrations",
      "Portfolio opportunities",
    ],
    caveatsHeading: "Worth knowing",
    caveats: [
      "Availability varies by location, category and provider.",
      "Provider eligibility requirements still apply.",
      "LOTACHI does not make clinical suitability decisions; that remains with the provider.",
    ],
    ctaLabel: "Join free as a Chi Chi",
  },
  forProviders: {
    heading: "For providers",
    audiencesHeading: "Being designed for",
    audiences: [
      "Training academies",
      "Colleges",
      "Salons",
      "Clinics",
      "Independent hairdressers, barbers & beauty professionals",
      "Educators",
      "Newly qualified professionals",
      "Practitioners building portfolios",
      "Organisations running practical training",
    ],
    ctaLabel: "Become a founding provider",
  },
};
