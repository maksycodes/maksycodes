import { ctas } from "./global";

// Provider sign-up page copy and form field options.

export const providersPage = {
  metaTitle: "Become a Founding Provider: Find Models for Your Opportunities",
  metaDescription:
    "Become a LOTACHI Founding Provider: no setup or subscription fees during the London pilot, and recruitment fees agreed before we begin sourcing models.",
  eyebrow: "Founding provider pilot",
  headline: "Become a Founding Provider.",
  body: "Chi Chis are LOTACHI members looking for model opportunities. Whether you're a training academy, a salon or clinic, or an independent hairdresser, barber or beauty professional, our pilot runs in and around London, and we welcome interest from providers anywhere as we plan where to expand next. Tell us about yourself and how you recruit today, and we'll be in touch.",
  pilotFocusNote:
    "Our pilot runs in and around London, prioritising hair and aesthetics providers. Working in beauty, nails or SPMU, or outside our pilot area? Register now and we'll reach out as the pilot extends to your category or area.",
  pilotNote: {
    heading: "Founding Provider Pilot: no setup or subscription fees.",
    body: "Tell us what you need, and we'll recruit and match Chi Chis for you. Recruitment fees are agreed upfront, linked to successful recruitment, and your booking and payment processes remain yours.",
    // Founder wording, 17 Dec. Don't commit to a fee structure or rate.
    constraints:
      "Recruitment fees are agreed before we begin sourcing models. During the pilot, any model treatment fee is paid directly to the provider. Pilot places are limited.",
    figures: [
      { value: "£0", caption: "Setup or subscription fees during the pilot" },
      { value: "Flexible pricing", caption: "Recruitment fees agreed before sourcing begins" },
    ],
    cta: { label: ctas.londonPilot.label, href: "#provider-form" },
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
    // Shown for "Your role"; see the shared stakeholderFields content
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
    // Optional pricing research (founder brief, 17 Dec). Research only:
    // nothing here is a LOTACHI price, rate or commitment, and the old £ fee
    // bands were removed so international providers answer in their own
    // currency and the bands can't read as LOTACHI's price.
    pricingResearch: {
      title: "Pricing research",
      description: "Optional, about a minute. It helps us design fair pricing. Nothing here is binding.",
      toggleLabel: "Answer a few quick pricing questions",
      chargesModelsLegend: "Do you normally charge models for their treatment?",
      chargesModelsOptions: ["Always", "Sometimes, depending on the treatment", "No, it's free for models"],
      noChargeOption: "No, it's free for models",
      priceRangeLegend: "Typical model treatment price",
      priceRangeHint: "Roughly what a model pays you per treatment, in your local currency.",
      currencyLabel: "Currency",
      currencyOtherLabel: "Currency code",
      priceFromLabel: "From",
      priceToLabel: "To",
      priceRangeError: "The \"to\" price should be the same as or higher than the \"from\" price.",
      feeCoversLegend: "What do those fees mainly cover?",
      feeCoversOptions: ["Materials and products only", "Materials plus some income", "Mainly a source of income", "Not sure"],
      feeInterestLegend: "Would you consider paying a recruitment fee when LOTACHI finds you a suitable model?",
      feeInterestOptions: ["Yes", "Possibly, depends on the fee", "Only for certain requirements", "No"],
      feeStructureLegend: "If you paid a recruitment fee, which arrangement would suit you best?",
      feeStructureOptions: [
        "A fixed fee per model",
        "A percentage of the model treatment fee",
        "A mix of both",
        "No preference",
        "Not sure yet",
      ],
      premiumLegend: "Would you pay more for urgent or specialist recruitment?",
      premiumOptions: ["Yes, for urgent requests", "Yes, for specialist or hard-to-find models", "Yes, for both", "No", "It depends"],
    },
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
    successHeadingPilotArea: "Thanks, we've received your details.",
    successBodyPilotArea: "We may contact you about early pilot opportunities as the platform develops.",
    successHeadingElsewhere: "Thanks for your interest from outside our pilot area.",
    successBodyElsewhere:
      "Your details help us plan where LOTACHI expands next. We'll be in touch as relevant opportunities develop.",
    errorMessage: "Something went wrong sending your details. Please try again, or email us directly at",
    // /providers/international (programme "international_partner_interest").
    // No pilot place, pricing or dates are offered outside the UK.
    international: {
      checkboxGroupLabel: "International interest",
      pilotLabel: "I'd be interested in early conversations about LOTACHI in my market.",
      submitLabel: ctas.international.label,
      successHeading: "Thanks for registering your interest.",
      successBody:
        "Your details help us understand where providers need models. LOTACHI isn't operating outside our London pilot yet, so there's nothing to book or pay for. We'll be in touch if we explore your market.",
    },
  },
};

// /providers/international: providers outside the UK. Honest status only:
// LOTACHI is piloting in London and is not operating in other markets.
export const internationalProvidersPage = {
  metaTitle: "International Provider Interest: Register for Your Market",
  metaDescription:
    "Providers outside the UK can register interest in LOTACHI. We're piloting in London and planning where to expand next. No pilot places, pricing or dates outside the UK yet.",
  eyebrow: "International provider interest",
  headline: "Outside the UK? Register your interest.",
  body: "Academies, salons, clinics, med spas, hairdressers, barbers, estheticians and independent beauty professionals anywhere can tell us how they recruit models today. Your answers help us decide where LOTACHI goes after the London pilot.",
  status: [
    { label: "Now", text: "Register your interest from any country." },
    { label: "Pilot", text: "The Founding Provider Pilot runs in and around London only." },
    { label: "Not yet", text: "No pilot places, pricing or launch dates outside the UK." },
  ],
  ukNote: "Based in the UK?",
  ukLink: { label: ctas.londonPilot.label, href: "/providers" },
};
