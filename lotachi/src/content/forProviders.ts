import { ctas } from "./global";

export const forProvidersPage = {
  metaTitle: "For Providers: Find Models for Beauty & Training Opportunities",
  metaDescription:
    "LOTACHI is building a marketplace to help training academies, salons, clinics and independent beauty professionals find and manage suitable models, piloting in London, open to interest worldwide.",
  eyebrow: "For providers",
  heading: "Find the right models without the chase.",
  lead: "For academies, salons, clinics and independent professionals who need models for training, assessments and portfolio work. Piloting in London.",
  cta: { label: ctas.londonPilot.label, href: "/providers#provider-form" },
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
  // Founder wording (D-29), replacing D-28's "Performance-based" figure.
  // £0 is scoped to the founding-provider pilot. No fee structure (fixed,
  // commission or hybrid) or rate is committed to: never publish one here.
  pricing: {
    heading: "Find the models you need. Without another subscription.",
    body: "During our founding-provider pilot, recruitment fees are agreed upfront and linked to successful recruitment. Your existing booking and payment processes remain yours.",
    constraints: "During the pilot, any model treatment fee is paid directly to the provider. Pilot places are limited.",
    figures: [
      { value: "£0", caption: "Setup or subscription fees during the pilot" },
      { value: "Flexible pricing", caption: "Recruitment fees agreed before sourcing begins" },
    ],
    cta: { label: ctas.londonPilot.label, href: "/providers#provider-form" },
    international: { lead: "Outside the UK?", label: ctas.international.label, href: ctas.international.href },
  },
  // Six inclusive categories (D-29). Descriptions are the founder's wording.
  // Every photo is unique on this page; the four new ones are Pexels photos
  // with camera data on their Pexels pages (see HANDOVER photo provenance).
  whoItsFor: {
    eyebrow: "Who it's for",
    heading: "Whatever your craft, find your next model.",
    tiles: [
      {
        label: "Academies & beauty schools",
        caption: "Practical training, assessments and demonstrations.",
        photo: {
          src: "/for-providers/who-academies.jpg",
          alt: "A trainee practising lash extensions on a training head",
        },
      },
      {
        label: "Salons, clinics & med spas",
        caption: "Staff development, new services and specialist treatments.",
        photo: {
          src: "/home/opportunity-chemical-peel.jpg",
          alt: "A skin treatment being applied in a clinic",
        },
      },
      {
        label: "Hairdressers & barbers",
        caption: "Creative work, colour, cutting and portfolio development.",
        photo: {
          src: "/for-providers/who-hair-barbers.jpg",
          alt: "A barber shaping a client's haircut",
        },
      },
      {
        label: "Estheticians & beauty therapists",
        caption: "Facials, skincare services and professional development.",
        photo: {
          src: "/home/category-aesthetics.jpg",
          alt: "A calming facial treatment in a treatment room",
        },
      },
      {
        label: "Independent beauty professionals",
        caption: "Makeup, nails, brows, lashes and portfolio work.",
        photo: {
          src: "/for-providers/who-independent.jpg",
          alt: "A makeup artist smiling at work",
        },
      },
      {
        label: "Educators & trainers",
        caption: "Masterclasses, workshops and practical demonstrations.",
        photo: {
          src: "/for-providers/who-educators.jpg",
          alt: "An educator giving a makeup demonstration to an audience",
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
    heading: "Your next model starts here.",
    quote: "Shaped by tutors, academies, clinics, salons and independent professionals.",
    photo: {
      src: "/home/audience-chi-chis.jpg",
      alt: "A Chi Chi smiling in a salon chair, hair clipped up for a styling session",
      width: 1600,
      height: 1200,
    },
  },
};
