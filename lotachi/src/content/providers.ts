import { ctas } from "./global";
import { categoryLabels } from "./taxonomy";

// Provider sign-up page copy and form field options.

export const providersPage = {
  metaTitle: "Become a Founding Provider: Find Models for Your Opportunities",
  metaDescription:
    "Become a LOTACHI Founding Provider: no setup or subscription fees during the London and Essex pilot, and any recruitment fee agreed in writing before recruitment begins.",
  eyebrow: "Founding provider pilot",
  headline: "Become a Founding Provider.",
  body: "For independent hairdressers, barbers and beauty professionals, salons, clinics, academies and educators. No salon, academy or company needed. Tell us how you recruit models today.",
  pilotFocusNote:
    "The London and Essex pilot starts with hair and aesthetics. In another category or area? Register now and we'll be in touch as the pilot grows.",
  pilotNote: {
    heading: "Founding Provider Pilot: no setup or subscription fees.",
    body: "Tell us what you need, and we'll look for suitable Chi Chis for you. Any recruitment fee is agreed in writing before recruitment begins, and your booking and payment processes remain yours.",
    // Founder wording (17 Dec), with "in writing" (19 Dec). Don't commit to
    // a fee structure or rate.
    constraints:
      "Any recruitment fee is agreed with you in writing before recruitment begins. During the pilot, any model treatment fee is paid directly to you. Pilot places are limited.",
    figures: [
      { value: "£0", caption: "Setup or subscription fees during the pilot" },
      { value: "In writing", caption: "Any recruitment fee, agreed before recruitment begins" },
    ],
    cta: { label: ctas.londonPilot.label, href: "#provider-form" },
  },
  form: {
    // "Which best describes you?" drives the whole form (founder brief,
    // 19 Dec, item 9): individuals aren't asked for an organisation, a role
    // or who approves partnerships, and only training providers are asked
    // about training days, class sizes and course dates. Ids are stored;
    // labels can change. `usLabel` is used on /us/providers. Historical
    // labels map to these ids in docs/data-architecture/consent-and-forms.md.
    providerTypes: [
      { id: "independent_hair", label: "Independent hairdresser or barber", usLabel: "Independent hairstylist or barber", kind: "individual" },
      {
        id: "independent_beauty",
        label: "Self-employed beauty professional",
        usLabel: "Independent beauty professional",
        hint: "Therapists, estheticians, makeup artists, nail, lash and brow technicians",
        kind: "individual",
      },
      { id: "aesthetics_practitioner", label: "Aesthetics practitioner", usLabel: "Aesthetics practitioner", kind: "individual" },
      { id: "salon_clinic", label: "Salon, clinic or spa", usLabel: "Salon, clinic or med spa", kind: "organisation" },
      { id: "academy", label: "Academy, college or training school", usLabel: "Cosmetology or esthetics school, or academy", kind: "training" },
      { id: "educator", label: "Educator or trainer", usLabel: "Educator or trainer", kind: "training_individual" },
      { id: "other", label: "Something else", usLabel: "Something else", kind: "organisation" },
    ] as const,
    providerTypeLegend: "Which best describes you?",
    providerTypeRequiredError: "Please choose the option that fits you best.",
    organisationLabel: "Organisation name",
    // American spelling on /us/providers.
    us: {
      organisationLabel: "Organization name",
      locationsIntro: "Add one or more places you work or train from. Organizations with several locations can add them all.",
      stepTitles: ["About you and your business", "How you find models", "Pricing and confirm"],
    },
    tradingNameLabel: "Business or trading name, if you use one",
    coordinatorLegend: "Do you already have a model coordinator or a pool of models you call on?",
    coordinatorOptions: ["Yes, a model coordinator", "Yes, a pool or list of models", "Both", "No"],
    coordinatorNote:
      "LOTACHI complements what you already have: an extra way to reach models when you need them, not a replacement for your team, model pool, WhatsApp groups or booking system.",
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
    categoryOptions: categoryLabels,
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
    pilotLabel: "I'd be interested in taking part in the Founding Provider Pilot.",
    pricingResearchInterestLabel: "I'm happy to be contacted for a short pricing research conversation.",
    privacyAckRequiredError: "Please confirm you've read the Privacy Policy.",
    serviceEmailsNotice: "We'll use your details to reply to you and about the pilot. We won't add you to anything else unless you tick below.",
    marketingLabel: "Send me occasional LOTACHI news and updates (optional).",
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
      // Not "about the pilot": these providers aren't in the London and Essex pilot.
      serviceEmailsNotice: "We'll use your details to reply to you and about LOTACHI in your market. We won't add you to anything else unless you tick below.",
      successHeading: "Thanks for registering your interest.",
      successBody:
        "Your details help us understand where providers need models. LOTACHI isn't operating outside our London and Essex pilot yet, so there's nothing to book or pay for. We'll be in touch if we explore your market.",
    },
  },
};

// /providers/international: providers outside the UK. Honest status only:
// LOTACHI is piloting in London and Essex and is not operating in other markets.
export const internationalProvidersPage = {
  metaTitle: "International Provider Interest: Register for Your Market",
  metaDescription:
    "Providers outside the UK can register interest in LOTACHI. We're piloting in London and Essex and planning where to expand next. No pilot places, pricing or dates outside the UK yet.",
  eyebrow: "International provider interest",
  headline: "Outside the UK? Register your interest.",
  body: "Tell us how you recruit models today. Your answers help us decide where LOTACHI goes after the London and Essex pilot. Registering is an expression of interest, not a launch commitment.",
  status: [
    { label: "Now", text: "Register your interest from any country." },
    { label: "Pilot", text: "The Founding Provider Pilot runs in and around London and Essex only." },
    { label: "Not yet", text: "No pilot places, pricing or launch dates outside the UK." },
  ],
  ukNote: "Based in the UK?",
  ukLink: { label: ctas.londonPilot.label, href: "/providers" },
};
