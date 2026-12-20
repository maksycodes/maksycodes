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
    // Business outcomes the pilot is testing (founder brief, 20 Dec). These
    // are aims, not demonstrated results, and the note says so.
    heading: "What the pilot aims to do for you",
    note: "Aims we're testing by hand in London and Essex, not yet proven.",
    photo: {
      src: "/home/opportunity-independent-hairdresser.jpg",
      alt: "A hairdresser cutting a client's hair in a plant-filled studio",
    },
    items: [
      {
        heading: "Less time sourcing models",
        body: "Tell us who you need for training, demos or portfolio work, and we search.",
      },
      {
        heading: "Help with last-minute cancellations",
        body: "We'll try to find a suitable replacement when a model drops out.",
      },
      {
        heading: "A wider pool of models",
        body: "Beyond your own posts and groups, including specific hair or skin types.",
      },
      {
        heading: "Works with what you use",
        body: "Your booking system, WhatsApp groups and model pool stay as they are.",
      },
    ],
  },
  // Moved from the homepage (founder brief, 19 Dec, item 3). The figure is
  // from a public count, not LOTACHI data: keep the source note with it.
  marketStat: {
    value: "129",
    heading: "model spaces. One college. Eight days.",
    body: "Model calls are scattered across social media and private groups. LOTACHI brings them together.",
    sourceNote: "17 to 24 November 2026. Not LOTACHI listings, bookings or confirmed unfilled spaces.",
  },
  // Founder wording (19 Dec, item 6), verbatim in `body`.
  coordinator: {
    heading: "Already have a model coordinator or model pool?",
    body: "LOTACHI complements your existing recruitment process, helping you reach additional models when you need them.",
  },
  // Founder wording (D-29), replacing D-28's "Performance-based" figure.
  // £0 is scoped to the founding-provider pilot. No fee structure (fixed,
  // commission or hybrid) or rate is committed to: never publish one here.
  pricing: {
    // Pilot-scoped (founder brief, 20 Dec): no pricing model is promised for
    // future services, and treatment payments go directly to the provider.
    heading: "Find the models you need. No subscription during the pilot.",
    body: "During the pilot, any recruitment fee is linked to successful recruitment, and models pay any treatment price directly to you.",
    constraints:
      "Pilot places are limited. Pricing after the pilot isn't set and may vary by service, within the referral and commission rules for your work and location.",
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
    tiles: [
      {
        label: "Academies, colleges & beauty schools",
        caption: "Training, assessments and demonstrations.",
        photo: {
          src: "/for-providers/who-academies.jpg",
          alt: "A trainee practising lash extensions on a training head",
        },
      },
      {
        label: "Salons, clinics & spas",
        caption: "Staff training, new services and specialist treatments.",
        photo: {
          src: "/home/opportunity-chemical-peel.jpg",
          alt: "A skin treatment being applied in a clinic",
        },
      },
      {
        label: "Hairdressers & barbers",
        caption: "Independent or salon-based: colour, cuts and portfolios.",
        photo: {
          src: "/for-providers/who-hair-barbers.jpg",
          alt: "A barber shaping a client's haircut",
        },
      },
      {
        label: "Therapists, estheticians & aesthetics practitioners",
        caption: "Facials, skin and aesthetic treatments.",
        photo: {
          src: "/home/category-aesthetics.jpg",
          alt: "A calming facial treatment in a treatment room",
        },
      },
      {
        label: "Makeup, nail, lash & brow artists",
        caption: "Self-employed or salon-based: new techniques and portfolios.",
        photo: {
          src: "/for-providers/who-independent.jpg",
          alt: "A makeup artist smiling at work",
        },
      },
      {
        label: "Educators, trainers & manufacturers",
        caption: "Masterclasses, workshops and product demonstrations.",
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
