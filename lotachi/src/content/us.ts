import { ctas } from "./global";

// /us and /us/providers: the US-facing pages (founder brief, 19 Dec, item 8).
// American spelling and US terms throughout. Honest status: LOTACHI is
// exploring the US. There is no confirmed US pilot city, launch date,
// pricing or operating model, and any US launch needs regulatory review
// first. Registering is an expression of interest, nothing more.

export const usPage = {
  metaTitle: "LOTACHI in the US: A New Way to Find Beauty Models",
  metaDescription:
    "LOTACHI is exploring the US. Cosmetology and esthetics schools, student salons, med spas, licensed professionals and educators can register interest. No US launch date yet.",
  eyebrow: "United States",
  heading: "A new way to find beauty models in the US.",
  intro:
    "LOTACHI connects people who want free and discounted beauty treatments with the schools and professionals who need models. Our first pilot is in the UK. We're exploring the US, and registering now helps us decide whether and where to start.",
  primaryCta: { label: "Register as a US provider", href: "/us/providers" },
  secondaryCta: { label: ctas.chiChi.label, href: ctas.chiChi.href },
  globalLink: { lead: "Not in the US?", label: "Go to the main site", href: "/" },
  photo: {
    src: "/for-providers/who-educators.jpg",
    alt: "An educator giving a makeup demonstration to an audience",
    width: 900,
    height: 1200,
  },

  status: {
    heading: "Where things stand",
    rows: [
      { status: "now" as const, text: "Anyone in the US can register as a LOTACHI model or register provider interest." },
      { status: "exploring" as const, text: "Whether LOTACHI works in the US, and where it could start." },
      { status: "planned" as const, text: "A US pilot, only if the interest is there. No city, date, pricing or operations are confirmed." },
    ],
    note: "Registering is an expression of interest, not a commitment from you or from us. Any US launch would first need a regulatory review, including the rules that apply in each state.",
  },

  who: {
    heading: "Who we'd like to hear from",
    items: [
      "Cosmetology schools and esthetics schools",
      "Student salons",
      "Licensed estheticians and cosmetologists",
      "Independent hairstylists and barbers",
      "Independent beauty professionals",
      "Med spas and clinics",
      "Educators and trainers",
      "Beauty brands and manufacturers",
    ],
    brandsLink: { lead: "A brand or manufacturer?", label: "See brand partnerships", href: "/brands" },
  },

  consumer: {
    heading: "Want free or discounted beauty treatments?",
    body: "Register as a LOTACHI model from anywhere in the US. It's free, 18+, and the more people register in an area, the more it helps us prioritise it, alongside provider availability and operational readiness.",
    cta: { label: ctas.chiChi.label, href: ctas.chiChi.href },
  },
  business: {
    heading: "Need models for training, services or your portfolio?",
    body: "Tell us how you find models today. It takes a few minutes.",
    cta: { label: "Register as a US provider", href: "/us/providers" },
  },

  disclaimer:
    "LOTACHI doesn't deliver treatments, prescribe medicines or assess clinical suitability. Providers remain responsible for licensing, consent, supervision and compliance with the rules where they work.",
};

export const usProvidersPage = {
  metaTitle: "US Provider Interest: Register to Find Beauty Models",
  metaDescription:
    "US cosmetology and esthetics schools, student salons, med spas, licensed professionals and educators: register interest in LOTACHI. No US launch date, pricing or pilot city yet.",
  eyebrow: "US provider interest",
  headline: "Tell us how you find models today.",
  body: "For cosmetology and esthetics schools, student salons, med spas, licensed estheticians and cosmetologists, independent stylists, barbers and educators. You don't need to own a school, salon or company.",
  status: [
    { label: "Now", text: "Register interest from anywhere in the US." },
    { label: "Exploring", text: "Whether and where LOTACHI could start in the US." },
    { label: "Not yet", text: "No US pilot city, launch date, pricing or operations." },
  ],
  formHeading: "About you and your business",
  formNote: "Registering interest doesn't commit you to anything, and there's nothing to pay.",
  backLink: { label: "LOTACHI in the US", href: "/us" },
};
