// Model sign-up page copy and form field options.

import { categoryLabels } from "./taxonomy";

export const modelsPage = {
  metaTitle: "Model Registration: Free and Discounted Beauty Treatments",
  metaDescription:
    "Register free (18+) from anywhere to become a LOTACHI treatment model and hear about free and discounted opportunities in hair, skincare, makeup, nails, lashes and brows, aesthetics and more.",
  eyebrow: "Model registration, open worldwide",
  headline: "Become a LOTACHI Model.",
  body: "Free for adults 18+, with no modelling experience or particular look needed. Tell us what you'd like to try, and we'll let you know if a relevant opportunity comes up.",
  // Three short reassurances replace four paragraphs of notes. The detail
  // (age checks, suitability questions, payment) lives in the FAQ.
  // Registration, the pilot and the marketplace are three different things
  // (founder brief, 19 Dec), so each point names which one it's about.
  points: [
    "Registering makes you part of LOTACHI's treatment model community. It doesn't book a treatment or guarantee an opportunity.",
    "In our London and Essex pilot, we'll match registered models with providers by hand once matching starts. Elsewhere, areas with more registrations become stronger candidates for launch, alongside provider availability and operational readiness.",
    "The LOTACHI marketplace, where you'll be able to browse and book, is in development.",
    "No photos or suitability questions at sign-up. During the pilot, if a session has a price, you pay the provider, not LOTACHI.",
  ],
  formHeading: "Model registration",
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
      "Registering means we'll email you about your registration and about opportunities that match what you've told us. Every email lets you stop them.",
    // One optional, unticked opt-in covers both kinds of update the founder
    // listed (19 Dec): marketplace progress and expansion to your area.
    marketingLabel: "Also send me occasional updates on the LOTACHI marketplace, and tell me when LOTACHI expands to my area (optional).",
    submitLabel: "Become a LOTACHI Model",
    // Two variants: the pilot area gets told they're in it, everyone else
    // gets told their registration is demand signal for where LOTACHI goes
    // next. See ModelForm.tsx and lib/location.ts for the pilot-area check.
    // Neither variant implies an appointment, a guaranteed opportunity or a
    // working marketplace.
    successHeadingPilotArea: "You're registered as a LOTACHI model.",
    successBodyPilotArea:
      "Welcome to the community. In London and Essex we'll match models with providers by hand, so we'll email you if a relevant opportunity comes up near you. Registering doesn't book a treatment or guarantee an opportunity.",
    successHeadingElsewhere: "You're registered as a LOTACHI model.",
    successBodyElsewhere:
      "Welcome to the community, and thank you for registering from outside our London and Essex pilot. Areas with more registrations become stronger candidates for launch, alongside provider availability and operational readiness. If you opted in, we'll let you know when LOTACHI expands to your area.",
    errorMessage: "Something went wrong sending your details. Please try again, or email us directly at",
  },
};
