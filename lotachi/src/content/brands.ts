export const brandsPage = {
  metaTitle: "For Brands: Model Recruitment for Professional Education",
  metaDescription:
    "How LOTACHI is developing a model recruitment service for manufacturers, distributors and professional brands delivering practitioner training.",
  eyebrow: "Professional brand partnerships",
  heading: "Your expertise. Our model network.",
  intro:
    "LOTACHI is developing a dedicated model recruitment service for professional beauty and aesthetics brands, manufacturers and distributors delivering practitioner education, product demonstrations and workshops. This is an early-stage partnership programme, not a live service yet, and we're not naming any brand we've spoken with without their permission.",
  sections: [
    {
      heading: "Training model recruitment",
      body: "Finding suitable models for product-specific training, so your education team can focus on teaching rather than recruiting.",
    },
    {
      heading: "Workshop and event support",
      body: "Models for demonstrations, masterclasses and launch events, sourced to suit what you're showing and who you're training.",
    },
    {
      heading: "Last-minute replacement recruitment",
      body: "Support when a model cancels close to a session, so a training event doesn't have to be rescheduled.",
    },
    {
      heading: "Multi-location recruitment",
      body: "Recruiting across more than one training location, as your education programme reaches more cities.",
    },
    {
      heading: "Practitioner network support",
      body: "Helping practitioners who've completed your training continue to access suitable models afterwards.",
    },
  ],
  builtAround: {
    heading: "Built around your existing operations",
    body: "LOTACHI is designed to sit alongside the recruitment, booking and training processes you already run, not replace them. We're asking you to try the recruiting, not adopt new software before we've shown that part works.",
  },
  pilot: {
    heading: "Explore a pilot partnership",
    body: "LOTACHI is currently developing its early partnership programme, with an initial pilot starting in and around London and Essex. We're welcoming conversations with brands, manufacturers and distributors anywhere in the world. If you run practical training, demonstrations or workshops and want to talk through your current model recruitment, we'd like to hear from your team.",
    cta: { label: "Discuss a partnership", href: "#brand-form" },
  },
  disclaimer:
    "LOTACHI does not deliver treatments, prescribe medicines or assess clinical suitability. Providers and brands remain responsible for their own clinical assessment, consent, supervision and regulatory compliance.",
  formHeading: "Brand Partnership Enquiry",
  formIntro:
    "Tell us about your organisation and we'll be in touch. The areas below are to help us understand your model recruitment needs; they're interests to explore, not services LOTACHI is confirming it can already deliver.",
  form: {
    organisationTypeOptions: ["Manufacturer", "Distributor", "Professional brand", "Other"],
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
      "If different from the markets above, add the towns or cities where you actually run training, demonstrations or events. Optional — add as many as apply.",
    categoryOptions: ["Hair", "Beauty", "Aesthetics", "Nails", "SPMU", "Skincare", "Equipment / devices", "Other"],
    educationTypeOptions: [
      "Practical training workshops",
      "Product demonstrations",
      "Certification courses",
      "CPD / ongoing education",
      "Launch events",
      "Online or hybrid training",
      "Other",
    ],
    partnershipInterestOptions: [
      "Model recruitment for training events",
      "Product demonstrations",
      "Last-minute model recruitment",
      "Recurring education partnerships",
      "Preferred supplier partnerships",
      "Supporting approved training providers",
      "Regional or international partnerships",
      "Exploring other opportunities",
    ],
    currentArrangementsLabel: "How do you currently recruit models for training, demonstrations or events?",
    challengesLabel: "What's the biggest challenge with model recruitment for your training and events?",
    organisationRequiredError: "Please enter your organisation name.",
    pilotInterestLabel: "I'd be interested in exploring a pilot partnership with LOTACHI.",
    submitLabel: "Submit partnership enquiry",
    errorMessage: "Something went wrong sending your details. Please try again, or email us directly at",
    // Two variants, same pattern as the model and provider forms: the pilot
    // area gets told the timing is useful, everyone else gets told their
    // enquiry is international demand signal. See BrandForm.tsx.
    successHeadingPilotArea: "Thank you — we've received your partnership enquiry.",
    successBodyPilotArea:
      "Our initial pilot is operating in and around London, so this is especially useful timing. We'll be in touch as we develop the partnership programme.",
    successHeadingElsewhere: "Thank you for your interest from outside our pilot area.",
    successBodyElsewhere:
      "Your enquiry helps us understand international demand for the partnership programme and plan where to take it next. We'll be in touch as things develop.",
  },
};
