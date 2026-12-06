export const howItWorksPage = {
  metaTitle: "How It Works",
  metaDescription: "A clear explanation of how LOTACHI is designed to connect model opportunities with the right people.",
  eyebrow: "How It Works",
  heading: "From discovery to aftercare.",
  intro:
    "LOTACHI is designed to take you from finding an opportunity to leaving with clear aftercare in hand, openly and without guesswork. Below is what that looks like once LOTACHI is fully built, alongside exactly what's true today.",

  // Four ways we describe where something stands, explained once here and
  // threaded through the stages below rather than stamped on every line.
  // "intended" is new copy. The other three reuse stageLegend's label/body
  // verbatim (locked wording, never edit), see page.tsx, which builds the
  // full framings list from stageLegend rather than duplicating its text.
  intendedFraming: {
    label: "The intended LOTACHI experience",
    body: "What this is designed to feel like once LOTACHI is fully built. Described honestly, as the destination we're building towards, not a claim that it's live today.",
  },
  framingsIntro: "Throughout this page, you'll see things described in one of four ways:",

  // Locked wording: these three label/body pairs are standing project
  // copy. Never alter, remove or rephrase them. Reposition freely.
  stageLegend: [
    { stage: "available", label: "Available now", body: "Live today: you can do this as soon as you join." },
    { stage: "pilot", label: "Pilot", body: "Happening manually, on a case-by-case basis, while we test the workflow." },
    { stage: "future", label: "Planned", body: "Not built yet. Described here so you know where things are heading." },
  ],

  stages: [
    {
      number: "01",
      id: "discover",
      title: "Discover",
      tagline: "Find opportunities that match you.",
      intendedExperience:
        "Browse beauty opportunities filtered to your category, location, availability and preferences, free and discounted treatments, training sessions, demonstrations and portfolio work included, so what you see is actually relevant to you.",
      todayHeading: "How this works today",
      todayBody:
        "During early access, you join the waitlist and tell us your category, location, availability and preferences. A provider tells LOTACHI what they need for a session, category, requirements and timing, and during the pilot, we manually introduce matching opportunities to people based on that information. This isn't automated yet.",
      plannedNote: "",
    },
    {
      number: "02",
      id: "connect",
      title: "Connect",
      tagline: "See if you're a potential match, and know who decides.",
      intendedExperience:
        "When there's a potential match, you'll be told clearly what's being asked. Where professional or clinical judgement is involved, the provider confirms suitability directly. LOTACHI never makes that decision, and never infers suitability from appearance or photos.",
      todayHeading: "How this works today",
      todayBody:
        "LOTACHI helps surface potentially suitable people based on the information you and the provider have given. During the pilot this is a manual, case-by-case step, not an automated decision. Where it matters, the provider then confirms suitability directly, now and in future, that's never a decision LOTACHI makes.",
      plannedNote: "",
    },
    {
      number: "03",
      id: "book",
      title: "Book",
      tagline: "Confirm the appointment, and know exactly who you pay.",
      intendedExperience:
        "Once you and the provider are matched, the appointment is confirmed with clear pricing upfront. If there's a cost, you pay the provider directly. LOTACHI doesn't take payment for treatments, during the pilot or after.",
      todayHeading: "How this works today",
      todayBody:
        "Structured, in-platform booking is planned for later. Right now, during the pilot, LOTACHI introduces you and the provider, and the provider confirms the appointment with you directly. Any payment for the treatment itself goes straight to the provider.",
      plannedNote: "Planned: structured booking and confirmation inside LOTACHI itself.",
    },
    {
      number: "04",
      id: "experience",
      title: "Experience",
      tagline: "Attend with clear expectations, and consent kept separate.",
      intendedExperience:
        "Attend your session knowing who's responsible for it and what to expect. Any photo or video consent is always requested separately from treatment consent, the two are never combined.",
      todayHeading: "How this works today",
      todayBody:
        "The provider remains responsible for delivering and supervising the session. Afterwards, they confirm your attendance to LOTACHI.",
      plannedNote: "",
    },
    {
      number: "05",
      id: "stay-connected",
      title: "Stay connected",
      tagline: "Know what happens after you leave, and what's coming.",
      intendedExperience:
        "Leave with clear aftercare and a way to reach your provider if a concern comes up, plus a record of what you've booked to look back on or go again.",
      todayHeading: "How this works today",
      todayBody:
        "Once booking functionality exists, providers will attach their own written aftercare and contact details to each completed booking. That's the provider's responsibility, not LOTACHI's: LOTACHI never writes aftercare content on a provider's behalf. This is planned, not live today.",
      plannedNote: "Planned: aftercare attached to every booking, plus reminders, favourite providers and reviews, see what's next below.",
    },
  ],

  note: "Where a step involves professional or clinical judgement, LOTACHI refers to people as 'potentially suitable' or 'potentially eligible'. The final decision always sits with the provider. LOTACHI does not infer suitability from appearance, and never writes aftercare content on a provider's behalf.",

  whatsNext: {
    eyebrow: "Looking ahead",
    heading: "What's next for LOTACHI",
    intro:
      "Staying connected is also where a lot of this is heading. These are capabilities we're planning, not features you can use yet. What we build, and in what order, will be shaped by what we learn from the pilot, as LOTACHI develops.",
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
