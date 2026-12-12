export const howItWorksPage = {
  metaTitle: "How It Works",
  metaDescription: "A clear explanation of how LOTACHI is designed to connect model opportunities with the right people.",
  eyebrow: "How It Works",
  heading: "From discovery to aftercare.",
  intro:
    "From finding an opportunity to leaving with clear aftercare in hand, openly and without guesswork. Below: what that looks like once LOTACHI is fully built, and exactly what's true today.",

  // The page's status key: a compact three-way legend (not a fourth
  // "intended experience" card — that's the page's overarching narrative,
  // carried by this heading/intro instead). Reused in the stage list below.
  statusLegend: {
    heading: "Built around you. Evolving with you.",
    intro: "We're bringing LOTACHI to life in stages. Here's what's available today, and what's coming next.",
    disclosure: "Early access is open worldwide. Our initial pilot is operating in and around London. The marketplace is not yet live.",
  },

  // Keep these short: the per-stage detail below carries the nuance
  // (manual/case-by-case, provider-led suitability, direct payment, etc).
  stageLegend: [
    { stage: "available", label: "Available now", body: "Ready for you to access today." },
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
        "Browse opportunities filtered to your category, location, availability and preferences, free and discounted treatments, training, demonstrations and portfolio work included, so what you see is actually relevant.",
      todayHeading: "How this works today",
      todayBody:
        "You join the waitlist and tell us your category, location, availability and preferences. A provider tells us what they need, category, requirements and timing, and during the pilot we manually match the two. This isn't automated yet.",
      plannedNote: "",
    },
    {
      number: "02",
      id: "connect",
      title: "Connect",
      tagline: "See if you're a potential match, and know who decides.",
      intendedExperience:
        "When there's a potential match, you'll be told clearly what's being asked. Where professional or clinical judgement is involved, the provider confirms suitability directly, never LOTACHI, and never from appearance or photos.",
      todayHeading: "How this works today",
      todayBody:
        "LOTACHI surfaces potentially suitable people from the information you and the provider gave. During the pilot this is manual, case-by-case, not automated. The provider then confirms suitability directly, now and always, that decision is never LOTACHI's.",
      plannedNote: "",
    },
    {
      number: "03",
      id: "book",
      title: "Book",
      tagline: "Confirm the appointment, and know exactly who you pay.",
      intendedExperience:
        "Once matched, the appointment is confirmed with clear pricing upfront. If there's a cost, you pay the provider directly, LOTACHI never takes payment for treatments.",
      todayHeading: "How this works today",
      todayBody:
        "In-platform booking is planned for later. For now, LOTACHI introduces you and the provider, who confirms the appointment with you directly. Payment for the treatment goes straight to them.",
      plannedNote: "Planned: structured booking and confirmation inside LOTACHI itself.",
    },
    {
      number: "04",
      id: "experience",
      title: "Experience",
      tagline: "Attend with clear expectations, and consent kept separate.",
      intendedExperience:
        "Attend knowing who's responsible and what to expect. Photo or video consent is always requested separately from treatment consent, never combined.",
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
        "Leave with clear aftercare, a way to reach your provider if a concern comes up, and a record of what you've booked.",
      todayHeading: "How this works today",
      todayBody:
        "Planned, not live today: providers will attach their own written aftercare and contact details to each completed booking. That's the provider's responsibility, LOTACHI never writes it on their behalf.",
      plannedNote: "Planned: aftercare attached to every booking, plus reminders, favourite providers and reviews, see what's next below.",
    },
  ],

  note: "Where a step involves professional or clinical judgement, LOTACHI refers to people as 'potentially suitable' or 'potentially eligible'. The final decision always sits with the provider, never inferred from appearance.",

  whatsNext: {
    eyebrow: "Looking ahead",
    heading: "What's next for LOTACHI",
    intro:
      "Capabilities we're planning, not features you can use yet. What we build, and in what order, will be shaped by what we learn from the pilot.",
    items: [
      {
        icon: "bell",
        title: "Personalised opportunity alerts",
        body: "Hear about opportunities that match you, as soon as they come up.",
      },
      {
        icon: "pin",
        title: "Location-based discovery",
        body: "Find opportunities near you, wherever you are.",
      },
      {
        icon: "bookmark",
        title: "Treatment wishlists",
        body: "Save treatments you're interested in, for when the right opportunity comes along.",
      },
      {
        icon: "clock",
        title: "Last-minute opportunities",
        body: "Get a heads-up on short-notice slots, if that's something you want.",
      },
      {
        icon: "heart",
        title: "Favourite providers",
        body: "Keep track of providers you've had a good experience with.",
      },
      {
        icon: "list",
        title: "Centralised booking management",
        body: "See everything you've booked, past and upcoming, in one place.",
      },
      {
        icon: "calendar",
        title: "Appointment reminders",
        body: "A reminder so you don't miss a session.",
      },
      {
        icon: "clipboard",
        title: "Aftercare, attached to every booking",
        body: "Clear aftercare and a way to reach your provider afterwards, attached to every booking.",
      },
      {
        icon: "star",
        title: "Reviews and feedback",
        body: "Share honest feedback, and read what others found before you book.",
      },
    ],
  },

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
  },
  forProviders: {
    heading: "For providers",
    audiencesHeading: "Being designed for",
    audiences: [
      "Training academies",
      "Colleges",
      "Salons",
      "Clinics",
      "Educators",
      "Newly qualified professionals",
      "Practitioners building portfolios",
      "Organisations running practical training",
    ],
  },
};
