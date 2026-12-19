// Model sign-up page copy and form field options.

import { categoryLabels } from "./taxonomy";

export const modelsPage = {
  metaTitle: "Join Early Access: Model Opportunities",
  metaDescription:
    "Join Early Access from anywhere to hear about free, discounted and other model opportunities in hair, skincare, makeup, nails, lashes and brows, aesthetics and more.",
  eyebrow: "Early access, open worldwide",
  headline: "Join Early Access.",
  body: "Free for adults 18+, with no modelling experience or particular look needed. Tell us what you'd like to try, and we'll let you know about opportunities near you.",
  // Three short reassurances replace four paragraphs of notes. The detail
  // (age checks, suitability questions, payment) lives in the FAQ.
  points: [
    "Our pilot is in and around London and Essex. Sign up from anywhere: it shows us where demand is, but isn't a promise of a launch near you.",
    "No photos or suitability questions at sign-up.",
    "During the pilot, if a session has a price, you pay the provider, not LOTACHI.",
  ],
  formHeading: "Chi Chi Early Access",
  form: {
    travelOptions: ["Up to 3 miles", "Up to 5 miles", "Up to 10 miles", "Further, if it's worth it", "Open to any distance"],
    // The shared treatment taxonomy (src/content/taxonomy.ts).
    categoryOptions: categoryLabels,
    availabilityOptions: ["Weekday daytimes", "Weekday evenings", "Weekend daytimes", "Weekend evenings"],
    minimumNoticeOptions: ["Same day", "Next day", "2–3 days", "A week or more"],
    priceInterestOptions: ["Free only", "Free or low-cost", "Open to discounted opportunities at different prices"],
    heardAboutUsOptions: ["TikTok", "Instagram", "Friend or family", "A provider or academy", "Search", "Other"],
    travelRequiredError: "Please tell us how far you're willing to travel.",
    categoriesRequiredError: "Please select at least one category.",
    availabilityRequiredError: "Please select at least one availability option.",
    minimumNoticeRequiredError: "Please tell us your shortest notice.",
    priceInterestRequiredError: "Please tell us your openness to priced opportunities.",
    countryRequiredError: "Please select your country.",
    cityRequiredError: "Please tell us your town or city.",
    countryPlaceholder: "Start typing a country",
    cityPlaceholder: "Start typing your town or city",
    cityNotListedLabel: "My city or town isn't listed",
    cityManualPlaceholder: "Type your town or city",
    citySearchAgainLabel: "Search for my city or town instead",
    preferredLocationsSearchPlaceholder: "Start typing a city or area, then select it",
    preferredLocationsManualPlaceholder: "Type a city or area",
    preferredLocationsNotListedLabel: "This area isn't listed",
    preferredLocationsSearchAgainLabel: "Search instead",
    preferredLocationsAddLabel: "Add",
    preferredLocationsRemoveLabel: "Remove",
    ageConfirmLabel: "I confirm I am 18 or over.",
    // Consent, split three ways (founder brief, 19 Dec, item 9): a required
    // privacy acknowledgement, a notice (not a checkbox) for the emails that
    // are the service itself, and an optional, unticked marketing opt-in.
    // There is deliberately no sponsored or advertising consent: that would
    // be a new kind of processing, asked separately if it's ever approved.
    serviceEmailsNotice:
      "Joining means we'll email you about your registration and about opportunities that match what you've told us. Every email lets you stop them.",
    marketingLabel: "Also send me occasional LOTACHI news and updates (optional).",
    submitLabel: "Join Early Access",
    // Two variants: the pilot area gets told they're in it, everyone else
    // gets told their registration is demand signal for where LOTACHI goes
    // next. See ModelForm.tsx and lib/location.ts for the pilot-area check.
    successHeadingPilotArea: "You're on the LOTACHI early-access list.",
    successBodyPilotArea: "We'll contact you when relevant opportunities become available near you.",
    successHeadingElsewhere: "Thanks for joining from outside our pilot area.",
    successBodyElsewhere:
      "Your registration helps us understand demand beyond London and Essex, and where LOTACHI goes next. We'll be in touch as things develop in your area.",
    errorMessage: "Something went wrong sending your details. Please try again, or email us directly at",
  },
};
