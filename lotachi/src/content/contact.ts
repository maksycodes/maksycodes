export const contactPage = {
  metaTitle: "Contact",
  metaDescription: "Get in touch with LOTACHI: general, provider, model and partnership enquiries.",
  eyebrow: "Contact",
  heading: "Say hello",
  body: "Use the form, or email us directly: provider enquiries go to a dedicated inbox.",
  reasonOptions: [
    "General enquiry",
    "Model enquiry",
    "Provider enquiry",
    "Partnership enquiry",
    "Concern about a provider or session",
    "Feedback",
  ],
  // Links can arrive with ?reason=concern or ?reason=feedback and land on
  // the form (#contact-form) with that option already chosen.
  reasonFromLink: {
    concern: "Concern about a provider or session",
    feedback: "Feedback",
  } as Record<string, string>,
  form: {
    submitLabel: "Send message",
    successHeading: "Thanks for getting in touch.",
    successBody: "We aim to reply within a few working days.",
    errorMessage: "Something went wrong sending your message. Please try again, or email us directly at",
  },
  partnerships: {
    id: "partnerships",
    heading: "Partnerships",
    body: "Want to partner with LOTACHI as an organisation, association, publication or platform? Pick 'Partnership enquiry' in the form.",
  },
  feedback: {
    id: "feedback",
    heading: "Help shape LOTACHI",
    body: "We're building LOTACHI in the open. Confused by something, or got feedback? Pick 'Feedback' in the form.",
  },
};
