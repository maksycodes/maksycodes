import { ctas } from "./global";

// /us: a US-facing landing page. Early-stage and honest about it: LOTACHI's
// pilot is in and around London; this page is a discovery/interest-gathering
// step for the US, not a claim that a US launch is scheduled. Uses American
// terminology (cosmetology school, esthetician, student salon, med spa)
// since this page's whole job is to read as native to a US visitor, unlike
// the rest of the site which stays UK-rooted in its working vocabulary.

export const usPage = {
  metaTitle: "LOTACHI in the United States",
  metaDescription:
    "LOTACHI is exploring a US expansion alongside its London pilot. Early access for US Chi Chis, cosmetology schools, student salons and med spas is open now.",
  eyebrow: "United States",
  heading: "Bringing LOTACHI to the US starts with a conversation.",
  intro:
    "Our first pilot is in London. We're exploring whether LOTACHI works in the US too. Nothing's live here yet, but early access is open across the US today.",

  consumer: {
    heading: "Want free or discounted model opportunities?",
    body: "Early access is open to Chi Chis anywhere in the US. Every sign-up helps us gauge demand.",
    cta: { label: ctas.chiChi.label, href: ctas.chiChi.href },
  },

  business: {
    heading: "Cosmetology schools, student salons and med spas",
    body: "Cosmetology schools, esthetics programs, student salons and med spas: tell us how you recruit models today.",
    cta: { label: ctas.international.label, href: ctas.international.href },
  },

  discovery: {
    eyebrow: "Where this stands",
    heading: "A discovery phase, not a launch date",
    body: [
      "We're talking to US cosmetology schools and training providers before committing to anything. There's no US pilot city, launch date or pricing yet.",
    ],
  },

  disclaimer:
    "LOTACHI doesn't deliver treatments, prescribe medicines or assess clinical suitability. Registering interest doesn't commit you to anything.",
};
