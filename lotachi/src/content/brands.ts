export const brandsPage = {
  metaTitle: "For Brands: Model Recruitment for Professional Education",
  metaDescription: "LOTACHI's model recruitment service for brands delivering practitioner training.",
  eyebrow: "Professional brand partnerships",
  heading: "Models for your product training, found for you.",
  intro: "Models for your practitioner education, demonstrations and launches, so your trainers can focus on teaching. Early stage, open to partners worldwide.",
  sections: [
    { heading: "Training models", body: "Matched to what you're teaching." },
    { heading: "Demonstrations and launches", body: "Models for masterclasses, workshops and events." },
    { heading: "Last-minute cover", body: "When a model cancels close to a session." },
    { heading: "Every location", body: "Recruiting wherever your programme runs." },
    { heading: "Practitioner network", body: "Helping the practitioners you train keep finding models." },
  ],
  builtAround: {
    heading: "It fits how you already train",
    body: "Works alongside how you already recruit, book and train. No new software.",
  },
  pilot: {
    heading: "Explore a pilot partnership",
    body: "Starting in and around London and Essex. Happy to talk to teams anywhere.",
    cta: { label: "Discuss a brand partnership", href: "#brand-form" },
  },
  disclaimer:
    "LOTACHI doesn't deliver treatments, prescribe medicines or assess clinical suitability. Providers and brands remain responsible for their own clinical assessment, consent, supervision and regulatory compliance.",
  formHeading: "Brand Partnership Enquiry",
  formIntro: "Tell us about your organisation. This explores interest; it doesn't confirm a service.",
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
      "If different from the markets above, add the towns or cities where you actually run training, demonstrations or events. Optional: add as many as apply.",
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
    successHeadingPilotArea: "Thank you, we've received your partnership enquiry.",
    successBodyPilotArea: "Our pilot operates in and around London, so the timing helps. We'll be in touch as the programme develops.",
    // Founder decision C (17 Dec): "International Partner Interest", kept
    // distinct from the London founding-provider pilot. No place, pricing
    // or dates are offered.
    successHeadingElsewhere: "Thank you. We've registered your international partner interest.",
    successBodyElsewhere: "London is our first operational market, so this isn't a pilot place or an offer. Your details help us plan where LOTACHI goes next, and we'll be in touch.",
  },
};
