// /contact. Eight enquiry categories (founder brief, 19 Dec, item 11), all
// sent through the one contact form: the category travels with the message
// (enquiry_category, plus a subject line) so concerns and privacy requests
// can be picked out and handled first. No new email addresses: only the two
// inboxes that already exist are shown.
export type EnquiryCategoryId =
  | "general"
  | "model"
  | "provider"
  | "international"
  | "brand_partnership"
  | "privacy_request"
  | "concern"
  | "feedback";

export const contactPage = {
  metaTitle: "Contact",
  metaDescription:
    "Contact LOTACHI: general, model, provider, international and brand enquiries, privacy and data requests, concerns about a provider or opportunity, and feedback.",
  heading: "Contact us",
  body: "Choose what your message is about, so it reaches the right place. We aim to reply within a few working days.",
  categories: [
    { id: "general", label: "General enquiry" },
    { id: "model", label: "Joining as a model (Chi Chi)" },
    { id: "provider", label: "Provider enquiry" },
    { id: "international", label: "International or US enquiry" },
    { id: "brand_partnership", label: "Brand or manufacturer partnership" },
    { id: "privacy_request", label: "Privacy or data request" },
    { id: "concern", label: "Concern about a provider or opportunity" },
    { id: "feedback", label: "Feedback" },
  ] as { id: EnquiryCategoryId; label: string }[],
  // Short guidance shown under the category select, per category.
  categoryHelp: {
    provider: { text: "Ready to apply? The Founding Provider form asks the right questions.", link: { label: "Become a Founding Provider", href: "/providers#provider-form" } },
    international: { text: "Providers outside the UK can register interest in their market.", link: { label: "Register international interest", href: "/providers/international" } },
    brand_partnership: { text: "The partnership form captures what you'd like to explore.", link: { label: "Discuss a brand partnership", href: "/brands#brand-form" } },
    model: { text: "To register as a treatment model, use the registration form.", link: { label: "Become a LOTACHI Model", href: "/models" } },
    privacy_request: {
      text: "Ask to see, correct or delete the details we hold about you. Unsubscribing only stops emails; deleting removes your details. We may need to confirm it's you.",
      link: { label: "Read the Privacy Policy", href: "/privacy" },
    },
    concern: {
      text: "Tell us who, where and when, and what happened. If anyone is hurt or unwell, get medical help first: call your local emergency number (999 in the UK, 911 in the US).",
      link: { label: "What LOTACHI can review", href: "/standards#concerns" },
    },
  } as Partial<Record<EnquiryCategoryId, { text: string; link: { label: string; href: string } }>>,
  // Shown on every category except a concern, where some detail may be needed.
  sensitiveDataNote: "Please don't include health, medical or treatment details in this form.",
  concernSensitiveNote: "Only include health details if you need them to explain what happened.",
  // Links can arrive with ?reason=<key> and land on the form with that
  // category chosen. Keys kept from earlier links still work.
  reasonFromLink: {
    concern: "concern",
    feedback: "feedback",
    privacy: "privacy_request",
    international: "international",
    us: "international",
    brand: "brand_partnership",
    provider: "provider",
    model: "model",
  } as Record<string, EnquiryCategoryId>,
  form: {
    categoryLabel: "What's this about?",
    submitLabel: "Send message",
    successHeading: "Thanks for getting in touch.",
    successBody: "We aim to reply within a few working days.",
    successBodyConcern: "Thank you for telling us. We read every concern and will reply as soon as we can.",
    errorMessage: "Something went wrong sending your message. Please try again, or email us directly at",
  },
  concernPanel: {
    heading: "Something not right?",
    body: "Raise a concern about a provider or opportunity. You don't need proof.",
    cta: { label: "Raise a concern", href: "/contact?reason=concern#contact-form" },
  },
  emailsHeading: "Prefer email?",
};
