// Model sign-up page copy and form field options.

export const modelsPage = {
  metaTitle: "Join Early Access: Model Opportunities",
  metaDescription:
    "Join Early Access from anywhere in the world and hear about free, discounted and other model opportunities in hair, beauty, aesthetics, nails and SPMU.",
  eyebrow: "Early access, open worldwide",
  headline: "Join Early Access: find model opportunities near you.",
  body: "A Chi Chi is what we call anyone in the LOTACHI community looking for a model opportunity: training sessions, assessments, portfolio work and more. Join Early Access, wherever you are, to hear about free, discounted and other opportunities near you.",
  pilotFocusNote:
    "Our initial pilot is operating in and around London, focused on hair and aesthetics. You can register from anywhere in the world for any of our five categories now — if you're in the pilot area, we'll contact you as opportunities open in the ones you choose; if you're elsewhere, your registration helps us understand demand and plan where LOTACHI goes next.",
  note: "Additional information may be requested later, only when it's relevant to a specific opportunity.",
  privacyNote:
    "We don't ask detailed suitability or treatment questions at sign-up. If a particular opportunity needs information such as hair characteristics, photos or provider-defined screening, we'll ask only when it's relevant.",
  paymentNote:
    "Joining is free. During the pilot, if an opportunity has a price, you pay the provider directly. LOTACHI doesn't take payment for treatments.",
  ageNote:
    "LOTACHI is for adults aged 18 and over. You may be asked to verify your age before accessing future booking functionality, and participating providers may require valid photographic ID at your appointment.",
  social: {
    heading: "Want opportunities sooner?",
    body: "Follow LOTACHI for new opportunities as they're announced.",
  },
  formHeading: "Chi Chi Early Access",
  formIntro: "Tell us what kinds of model opportunities you're interested in.",
  form: {
    travelOptions: ["Up to 3 miles", "Up to 5 miles", "Up to 10 miles", "Further, if it's worth it", "Open to any distance"],
    categoryOptions: ["Hair", "Aesthetics", "Beauty", "Nails", "SPMU", "Other"],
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
    consentLabel: "I'd like to hear from LOTACHI about relevant model opportunities and updates.",
    submitLabel: "Join Early Access",
    // Two variants: the pilot area gets told they're in it, everyone else
    // gets told their registration is demand signal for where LOTACHI goes
    // next. See ModelForm.tsx for the London-area check.
    successHeadingPilotArea: "You're on the LOTACHI early-access list.",
    successBodyPilotArea: "We'll contact you when relevant opportunities become available near you.",
    successHeadingElsewhere: "Thanks for joining from outside our pilot area.",
    successBodyElsewhere:
      "Your registration helps us understand demand beyond London and plan where LOTACHI goes next. We'll be in touch as relevant opportunities or expansion plans develop in your area.",
    errorMessage: "Something went wrong sending your details. Please try again, or email us directly at",
  },
};
