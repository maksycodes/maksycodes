export const forProvidersPage = {
  metaTitle: "For Providers: Find Models for Beauty & Training Opportunities",
  metaDescription:
    "LOTACHI is building a marketplace to help training academies, salons, clinics and independent beauty professionals find and manage suitable models, piloting in London, open to interest worldwide.",
  eyebrow: "For providers",
  heading: "Find the right models without the chase.",
  lead: "For academies, salons, clinics and independent professionals who need models for training, assessments and portfolio work. Piloting in London.",
  cta: { label: "Apply for a pilot place", href: "/providers#provider-form" },
  secondaryCta: { label: "How the pilot works", href: "/how-it-works" },
  pilotBenefits: {
    heading: "What the pilot does for you",
    note: "All available during the London pilot.",
    photo: {
      src: "/home/opportunity-independent-hairdresser.jpg",
      alt: "A hairdresser cutting a client's hair in a plant-filled studio",
    },
    items: [
      {
        number: "01",
        heading: "Fill the hard ones",
        body: "Specialist and last-minute requirements, without relying only on social posts and mailing lists.",
      },
      {
        number: "02",
        heading: "Ask for exactly who you need",
        body: "Tell us the hair type, skin type or other traits a session needs, and we match people likely to fit.",
      },
      {
        number: "03",
        heading: "Replace a no-show fast",
        body: "When a model drops out, we help you find someone suitable quickly.",
      },
      {
        number: "04",
        heading: "Keep your own system",
        body: "LOTACHI works alongside your booking system. You tell us what photos or video are for, and attach your aftercare.",
      },
    ],
  },
  // Founder decision, 17 Dec: £0 is scoped to the founding-provider pilot,
  // and no fee structure (fixed, commission or hybrid) is committed to.
  pricing: {
    heading: "No set-up cost for founding providers.",
    body: "Recruitment fees are agreed before we begin sourcing models. During the pilot, any model treatment fee is paid directly to the provider. Pilot places are limited.",
    figures: [
      { value: "£0", caption: "Set-up or subscription in the founding-provider pilot" },
      { value: "Performance-based", caption: "Recruitment fees" },
    ],
    cta: { label: "Apply for a pilot place", href: "/providers#provider-form" },
  },
  whoItsFor: {
    heading: "Who it's for",
    tiles: [
      {
        label: "Training academies",
        caption: "Assessments, practicals and demos",
        photo: {
          src: "/home/audience-providers.jpg",
          alt: "A beauty professional in a training studio, ready for a practical session",
        },
      },
      {
        label: "Salons & clinics",
        caption: "Training new and existing staff",
        photo: {
          src: "/home/category-aesthetics.jpg",
          alt: "A calming facial treatment in a salon setting",
        },
      },
      {
        label: "Hairdressers & barbers",
        caption: "Portfolio and creative work",
        photo: {
          src: "/home/opportunity-balayage.jpg",
          alt: "A hairdresser applying colour during a cut",
        },
      },
      {
        label: "Makeup, nails, brows & lashes",
        caption: "Practice, portfolio and content",
        photo: {
          src: "/home/opportunity-biab.jpg",
          alt: "A nail technician applying gel polish",
        },
      },
    ],
  },
  comingLater: {
    label: "Coming later",
    intro: "Ideas we're exploring with providers. None of these are available yet.",
    columns: [
      {
        heading: "Find models",
        items: ["Targeted recruitment", "Local model discovery", "Returning-model pools"],
      },
      {
        heading: "Manage opportunities",
        items: ["Waiting lists and reminders", "Attendance tracking", "Reporting"],
      },
      {
        heading: "Grow your reach",
        items: ["Multi-location recruitment", "Booking handoffs", "Brand and educator networks"],
      },
    ],
  },
  closing: {
    heading: "Apply for a pilot place",
    quote: "Shaped by tutors, academies, clinics, salons and independent professionals.",
    photo: {
      src: "/home/audience-chi-chis.jpg",
      alt: "A group of Chi Chis laughing together",
      width: 1600,
      height: 1200,
    },
  },
};
