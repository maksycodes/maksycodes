// Provider sign-up page copy and form field options.

export const providersPage = {
  metaTitle: "Become a Founding Provider: Find Models for Your Opportunities",
  metaDescription:
    "Become a LOTACHI Founding Provider. No subscription — a successful-fill fee applies only after a recruited Chi Chi has attended and you've confirmed it.",
  eyebrow: "Founding provider pilot",
  headline: "Become a Founding Provider.",
  body: "Chi Chis are LOTACHI members looking for model opportunities. Whether you're a training academy, a salon or clinic, or an independent hairdresser, barber or beauty professional, our pilot runs in and around London and we welcome interest from providers anywhere as we plan where to expand. Tell us about yourself and how you currently recruit, and we'll be in touch.",
  photo: {
    src: "/home/opportunity-independent-hairdresser.jpg",
    alt: "An independent hairdresser cutting a client's hair in her salon",
    width: 1333,
    height: 2000,
  },
  pilotFocusNote:
    "Our pilot runs in and around London, prioritising hair and aesthetics providers. In beauty, nails or SPMU, or outside our pilot area? Register now; we'll contact you as the pilot extends to your category or area.",
  terms: [
    { value: "£0", label: "Subscription or set-up cost" },
    { value: "Per fill", label: "A successful-fill fee, only once a recruited Chi Chi has attended and you've confirmed it" },
  ],
  formIntro: {
    heading: "Founding provider application",
    subcopy: "About five minutes. Nothing is binding until you sign a pilot agreement.",
  },
  pilotNote: {
    heading: "Founding Provider Pilot: no subscription, fee only after verified attendance.",
    body: "No subscription, no set-up cost. Tell us what you need; we recruit and match Chi Chis for you. A successful-fill fee applies only once a recruited Chi Chi has attended and you've confirmed it, set out in a short pilot agreement beforehand, and may differ for urgent or hard-to-fill requirements.",
    constraints:
      "Chi Chis pay you directly for any priced opportunity; LOTACHI doesn't handle payments during the pilot. Pilot places are limited, and platform-wide pricing will be set later, based on what we learn.",
    cta: { label: "Join the Founding Provider Pilot", href: "#provider-form" },
  },
  form: {
    // Drives ProviderForm.tsx's conditional onboarding: academy-style class
    // questions (training days, trainees per session, next training dates)
    // only show for the first option, so independent professionals aren't
    // asked for irrelevant class-size or course-schedule information.
    providerTypeOptions: [
      "Training academy or college",
      "Salon or clinic",
      "Independent hairdresser, barber or beauty professional",
      "Independent educator or trainer",
      "Other",
    ],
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
      "Your details help us plan where LOTACHI expands next. We'll be in touch as relevant opportunities develop.",
    errorMessage: "Something went wrong sending your details. Please try again, or email us directly at",
  },
};
