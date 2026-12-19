import { ctas } from "./global";

export const forProvidersPage = {
  metaTitle: "For Providers: Find Models for Beauty & Training Opportunities",
  metaDescription:
    "LOTACHI helps independent hairdressers, barbers and beauty professionals, salons, clinics, academies and educators find suitable models. Piloting in London and Essex, open to interest worldwide.",
  eyebrow: "For providers",
  heading: "Find the right models without the chase.",
  lead: "For independent and self-employed professionals, salons, clinics, academies and educators who need models. No salon, academy or company needed. Piloting in London and Essex.",
  cta: { label: ctas.londonPilot.label, href: "/providers#provider-form" },
  secondaryCta: { label: "How the pilot works", href: "/how-it-works" },
  pilotBenefits: {
    heading: "What the pilot does for you",
    note: "During the London and Essex pilot, matching is done by hand.",
    photo: {
      src: "/home/opportunity-independent-hairdresser.jpg",
      alt: "A hairdresser cutting a client's hair in a plant-filled studio",
    },
    items: [
      {
        heading: "Help with the hard ones",
        body: "Specialist and short-notice requirements, reaching people beyond your own posts and groups.",
      },
      {
        heading: "Describe who you need",
        body: "Hair type, skin type or other traits. We look for people likely to fit; the final say is always yours.",
      },
      {
        heading: "Cover a cancellation",
        body: "We'll try to find someone suitable when a model drops out close to a session.",
      },
      {
        heading: "Keep your own system",
        body: "Bookings, consultations and payments stay in the tools you already use.",
      },
    ],
  },
  // Moved from the homepage (founder brief, 19 Dec, item 3). The figure is
  // from a public count, not LOTACHI data: keep the source note with it.
  marketStat: {
    value: "129",
    heading: "model spaces. One college. Eight days.",
    body: "Model opportunities are scattered across social media and private groups. LOTACHI brings them together.",
    sourceNote: "17 to 24 November 2026. Not LOTACHI listings, bookings or confirmed unfilled spaces.",
  },
  // Founder wording (19 Dec, item 6), verbatim in `body`.
  coordinator: {
    heading: "Already have a model coordinator or an established model pool?",
    body: "LOTACHI complements your existing recruitment process, helping you reach additional models when you need them.",
    note: "It's extra reach, not a replacement for your team, your model pool, your WhatsApp groups or your booking system.",
  },
  // Founder wording (D-29), replacing D-28's "Performance-based" figure.
  // £0 is scoped to the founding-provider pilot. No fee structure (fixed,
  // commission or hybrid) or rate is committed to: never publish one here.
  pricing: {
    heading: "Find the models you need. Without another subscription.",
    body: "During the founding-provider pilot there are no setup or subscription fees. Any recruitment fee is agreed with you in writing before recruitment begins, and is linked to successful recruitment.",
    constraints:
      "During the pilot, any model treatment fee is paid directly to you. Pilot places are limited. Pricing after the pilot hasn't been set, and any fee arrangement has to fit the rules on referral fees and commissions that apply to your work.",
    figures: [
      { value: "£0", caption: "Setup or subscription fees during the pilot" },
      { value: "In writing", caption: "Any recruitment fee, agreed before recruitment begins" },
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
    note: "You don't need to own a salon, academy or company. Self-employed and independent professionals are just as welcome.",
    tiles: [
      {
        label: "Academies, colleges & beauty schools",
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
        caption: "Independent or salon-based: colour, cutting and portfolio work.",
        photo: {
          src: "/for-providers/who-hair-barbers.jpg",
          alt: "A barber shaping a client's haircut",
        },
      },
      {
        label: "Therapists, estheticians & aesthetics practitioners",
        caption: "Facials, skin and aesthetic treatments, and professional development.",
        photo: {
          src: "/home/category-aesthetics.jpg",
          alt: "A calming facial treatment in a treatment room",
        },
      },
      {
        label: "Makeup, nail, lash & brow artists",
        caption: "Self-employed or salon-based: new techniques and portfolio work.",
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
