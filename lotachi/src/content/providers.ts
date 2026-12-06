// Provider sign-up page copy and form field options.

export const providersPage = {
  metaTitle: "Become a Founding Provider: Find Models for Training",
  metaDescription:
    "Become a LOTACHI Founding Provider, from anywhere in the world. No subscription: a successful-fill fee applies only after a LOTACHI-recruited Chi Chi has attended and you've confirmed it.",
  eyebrow: "Founding provider pilot",
  headline: "Become a Founding Provider.",
  body: "Chi Chis are LOTACHI community members looking for model opportunities. LOTACHI's initial pilot is operating with providers in and around London, and we're welcoming expressions of interest from providers anywhere in the world as we plan where to expand next. Tell us about your organisation and how you currently recruit, and we'll be in touch as things develop.",
  pilotFocusNote:
    "Our initial pilot is operating in and around London, prioritising hair and aesthetics providers. If you work in beauty, nails or SPMU, or you're based outside our pilot area, register now — we'll contact you as the pilot extends to your category or area.",
  pilotNote: {
    heading: "Founding Provider Pilot: no subscription, fee only after verified attendance.",
    body: "No subscription and no set-up cost. During the pilot you tell us what you need, we recruit and match Chi Chis for you, and a successful-fill fee applies only once a LOTACHI-recruited Chi Chi has attended and you've confirmed it. The fee is set out in a short pilot agreement with you before we start, and may differ for standard and urgent or hard-to-fill requirements.",
    constraints:
      "Chi Chis pay you directly for any priced opportunity. LOTACHI doesn't handle treatment payments during the pilot. Pilot places are limited, and pricing for the wider platform will be set separately, based on what we learn.",
    cta: { label: "Join the Founding Provider Pilot", href: "#provider-form" },
  },
  form: {
    providerTypeOptions: ["Academy", "College", "Clinic", "Salon", "Independent educator", "Practitioner", "Other"],
    // Shown for "Your role" — see the shared stakeholderFields content
    // (src/content/stakeholder.ts) for the rest of this block's copy,
    // reused identically by the brand partnership form.
    roleOptions: [
      "Business owner / Director",
      "Education manager",
      "Tutor / Trainer",
      "Model coordinator",
      "Administrator",
      "Marketing manager",
      "Other",
    ],
    categoryOptions: ["Hair", "Beauty", "Aesthetics", "Nails", "SPMU", "Other"],
    trainingDaysOptions: ["1 day/month", "2–4 days/month", "5–10 days/month", "More than 10 days/month", "Varies a lot"],
    traineesPerSessionOptions: ["1–5", "6–15", "16–30", "30+"],
    volumeOptions: [
      "1–2 per month",
      "3–5 per month",
      "6–10 per month",
      "11–20 per month",
      "21–50 per month",
      "50+ per month",
      "Varies a lot",
    ],
    requirementsNext30DaysOptions: ["None yet", "1–2", "3–5", "6–10", "More than 10", "Not sure yet"],
    urgentHardToFillValueOptions: [
      "Very valuable: it's a regular problem",
      "Somewhat valuable",
      "Not a priority for us",
    ],
    successfulFillFeeInterestOptions: ["Yes", "Possibly, depends on the fee", "Only for certain requirements", "No"],
    successfulFillFeeRangeOptions: ["Under £5", "£5–£10", "£10–£20", "£20+", "Depends on the requirement"],
    purposeOptions: [
      "Training",
      "Assessment",
      "Demonstration",
      "Portfolio",
      "Content creation",
      "Newly qualified practitioner",
      "New treatment/service",
      "Other",
    ],
    fillDifficultyOptions: ["Often", "Sometimes", "Rarely", "Never"],
    lastMinuteOptions: ["Frequently", "Occasionally", "Rarely", "Never"],
    sourceOptions: [
      "Facebook",
      "WhatsApp",
      "Existing customer database",
      "Mailing list",
      "Friends/family",
      "Instagram",
      "Own website",
      "Other",
    ],
    nextTrainingDatesLabel: "Any training dates in the next 3–6 months you can share?",
    pilotLabel: "I'd be interested in participating in an early LOTACHI pilot.",
    hasAppointmentsLabel: "I have real model opportunities LOTACHI could help fill during the pilot.",
    // Generic location-field copy (placeholders, button labels) lives in
    // the shared locationFieldsCopy content, reused by BrandForm too.
    locationRequiredError: "Please add at least one operating or training location.",
    locationsIntro: "Add one or more places you operate or train from. Multi-location or international organisations can add several.",
    submitLabel: "Become a Founding Provider",
    successHeadingPilotArea: "Thank you, we've received your details.",
    successBodyPilotArea: "LOTACHI may contact you regarding early pilot opportunities as the platform develops.",
    successHeadingElsewhere: "Thank you for your interest from outside our pilot area.",
    successBodyElsewhere:
      "Your details help us understand provider supply beyond London and plan where LOTACHI expands next. We'll be in touch as relevant opportunities or expansion plans develop.",
    errorMessage: "Something went wrong sending your details. Please try again, or email us directly at",
  },
};
