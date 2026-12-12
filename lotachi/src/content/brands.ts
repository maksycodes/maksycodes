export const brandsPage = {
  metaTitle: "For Brands: Model Recruitment for Professional Education",
  metaDescription:
    "LOTACHI's model recruitment service for manufacturers, distributors and professional brands delivering practitioner training.",
  eyebrow: "Professional brand partnerships",
  heading: "Your expertise. Our model network.",
  intro:
    "LOTACHI is building a model recruitment service for beauty and aesthetics brands, manufacturers and distributors running practitioner education, product demos and workshops. Early-stage, not a live service yet, and we never name a brand we've spoken with without their permission.",
  sections: [
    {
      heading: "Training model recruitment",
      body: "Suitable models for product-specific training, so your education team can focus on teaching, not recruiting.",
    },
    {
      heading: "Workshop and event support",
      body: "Models for demonstrations, masterclasses and launch events, matched to what you're showing and teaching.",
    },
    {
      heading: "Last-minute replacement recruitment",
      body: "Support when a model cancels close to a session, so the event doesn't have to be rescheduled.",
    },
    {
      heading: "Multi-location recruitment",
      body: "Recruiting across more than one training location, as your programme reaches more cities.",
    },
    {
      heading: "Practitioner network support",
      body: "Helping practitioners who've completed your training keep access to suitable models afterwards.",
    },
  ],
  builtAround: {
    heading: "Built around your existing operations",
    body: "LOTACHI sits alongside the recruitment, booking and training processes you already run, not in place of them. We're asking you to try the recruiting, not adopt new software, before we've shown that part works.",
  },
  pilot: {
    heading: "Explore a pilot partnership",
    body: "LOTACHI's early partnership programme is starting its pilot in and around London and Essex, with conversations welcome from brands, manufacturers and distributors anywhere in the world. If you run practical training, demonstrations or workshops, we'd like to hear from your team.",
    cta: { label: "Discuss a partnership", href: "#brand-form" },
  },
  disclaimer:
    "LOTACHI does not deliver treatments, prescribe medicines or assess clinical suitability. Providers and brands remain responsible for their own clinical assessment, consent, supervision and regulatory compliance.",
  formHeading: "Brand Partnership Enquiry",
  formIntro:
    "Tell us about your organisation and we'll be in touch. The fields below help us understand your needs; they're interests to explore, not services we're confirming we can already deliver.",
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
    successBodyPilotArea: "Our pilot operates in and around London, so the timing is especially useful. We'll be in touch as the programme develops.",
    successHeadingElsewhere: "Thank you for your interest from outside our pilot area.",
    successBodyElsewhere: "Your enquiry helps us understand international demand and plan where to take the programme next. We'll be in touch as things develop.",
  },
};
