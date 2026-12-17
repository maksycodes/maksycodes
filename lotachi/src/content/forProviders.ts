export const forProvidersPage = {
  metaTitle: "For Providers: Find Models for Beauty & Training Opportunities",
  metaDescription:
    "LOTACHI is building a marketplace to help training academies, salons, clinics and independent beauty professionals find and manage suitable models, piloting in London, open to interest worldwide.",
  eyebrow: "For providers",
  heading: "Find the right models without the chase.",
  lead: "For academies, salons, clinics and independent professionals who need models for training, assessments and portfolio work. Piloting in London.",
  cta: { label: "Apply for a pilot place", href: "/providers#provider-form" },
  secondaryCta: { label: "How the pilot works", href: "/how-it-works" },
  groups: [
    {
      heading: "Recruit",
      status: "pilot" as const,
      items: [
        {
          heading: "Specialist and last-minute requirements",
          body: "Fill hard-to-find roles without relying only on social posts and mailing lists.",
        },
        {
          heading: "Reach further",
          body: "Beyond your existing customer list and social following.",
        },
        {
          heading: "Be specific",
          body: "Tell us the hair type, skin type or other traits a session needs, and we match people likely to fit.",
        },
      ],
    },
    {
      heading: "Run sessions",
      status: "pilot" as const,
      items: [
        {
          heading: "Works alongside your booking system",
          body: "LOTACHI doesn't replace what you already use.",
        },
        {
          heading: "Photos, video and aftercare",
          body: "Tell us what any media is for, and attach written aftercare to each booking.",
        },
        {
          heading: "Fast replacements",
          body: "When a model drops out, find someone suitable quickly.",
        },
      ],
    },
    {
      heading: "Coming later",
      status: "planned" as const,
      items: [
        {
          heading: "A pool of returning models",
          body: "Invite back people who've been a good fit before.",
        },
        {
          heading: "Less repetitive admin",
          body: "Cut the time spent re-posting the same requirement.",
        },
        {
          heading: "Matching and workflow tools",
          body: "Manage interest, bookings and replacements more systematically.",
        },
      ],
    },
  ],
  pullQuote: "Shaped by tutors, academies, clinics, salons and independent professionals.",
  pilot: {
    heading: "You pay only when a Chi Chi attends.",
    body: "Tell us what you need, and we'll recruit and match Chi Chis for you. Set out upfront in a short pilot agreement, which may differ for urgent or hard-to-fill requirements. Chi Chis pay you directly for the session; pilot places are limited.",
    figures: [
      { value: "£0", caption: "Subscription or set-up" },
      { value: "Per fill", caption: "Only after confirmed attendance" },
    ],
    cta: { label: "Join the Founding Provider Pilot", href: "/providers#provider-form" },
  },
  vision: {
    eyebrow: "The wider direction",
    heading: "Where LOTACHI is heading",
    intro:
      "LOTACHI works alongside the booking and practice-management systems you already use. The themes below are things we're exploring, not software available today, subject to commercial validation.",
    themes: [
      {
        heading: "Find models",
        body: "Reach the right models faster (including at short notice) without extra manual outreach.",
        tags: ["Targeted recruitment", "Last-minute replacements", "Local model discovery", "Recruitment coordination"],
      },
      {
        heading: "Manage opportunities",
        body: "Keep sessions organised from interest through to attendance, alongside the tools you already use.",
        tags: [
          "Optional booking management",
          "Waiting lists",
          "Automated reminders",
          "Attendance tracking",
          "Cancellation management",
          "Reporting",
        ],
      },
      {
        heading: "Grow your reach",
        body: "Extend how, and where, your opportunities reach potential models.",
        tags: [
          "Opportunity distribution",
          "Booking handoffs",
          "Complementary integrations",
          "Multi-location recruitment",
          "Professional brand and practitioner networks",
        ],
      },
    ],
  },
};
