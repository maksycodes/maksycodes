// The eight commitments are grouped under the four moments of a session.
// Numbering (01-08) runs in this order, so keep the moments in sequence.
// Commitment wording is the founder-approved text: don't edit it casually.
export const standardsPage = {
  metaTitle: "Our Standards: The LOTACHI Model Care Standard",
  metaDescription: "What LOTACHI expects from every provider recruiting through the platform.",
  eyebrow: "Our standards",
  heading: "The LOTACHI Model Care Standard",
  intro:
    "What we ask of every provider, written down. It isn't a certification, and we're still reviewing it as the pilot runs.",
  moments: [
    {
      heading: "Before you book",
      note: "What you'll know upfront.",
      commitments: [
        {
          heading: "Transparent pricing",
          body: "Every cost, add-ons included, is listed upfront. Nothing gets added halfway through.",
        },
        {
          heading: "Clear disclosure",
          body: "You'll know who is doing your treatment, and who is supervising them, before you arrive.",
        },
        {
          heading: "Credentials and insurance",
          body: "Providers self-attest to having the qualifications, supervision and insurance for what they offer.",
        },
      ],
    },
    {
      heading: "On the day",
      note: "How the session is run.",
      commitments: [
        {
          heading: "Informed, separate consent",
          body: "Agreeing to a treatment and agreeing to be photographed are two separate questions, asked separately.",
        },
        {
          heading: "Fair cancellation terms",
          body: "Lateness, no-shows and cancellations follow the same fair process, whichever side they come from.",
        },
      ],
    },
    {
      heading: "Afterwards",
      note: "What happens when you leave.",
      commitments: [
        {
          heading: "Aftercare, clearly set out",
          body: "What happens after the session, corrective work included, is explained before it starts.",
        },
        {
          heading: "A way to complain",
          body: "Chi Chis and providers have a clear way to raise a problem, and know what happens next.",
        },
      ],
    },
    {
      heading: "Always",
      note: "How Chi Chis are treated.",
      commitments: [
        {
          heading: "Fair, respectful treatment",
          body: "Chi Chis give up their time to help someone train. They're treated with the same respect as a paying client.",
        },
      ],
    },
  ],
  fallsShort: {
    heading: "If a provider falls short",
    // TODO(founder): replace this placeholder with the real policy: how a
    // Chi Chi reports a provider who doesn't meet the standard, and what
    // LOTACHI does next. Don't invent it.
    body: "[TODO: what LOTACHI does when a provider doesn't meet the standard, e.g. how to report it and what happens next.]",
    link: { label: "Raise a concern", href: "/contact#feedback" },
  },
  // Legal qualifier: keep this wording unchanged.
  status: {
    heading: "Still a draft, and we'll say so",
    body: "The Model Care Standard is a written set of expectations. It hasn't been through full legal review, and we can't yet independently verify that every provider meets every point. Our Safety & Marketplace Disclaimer sets out how responsibility works while LOTACHI is pre-launch.",
    cta: { label: "Read the Marketplace Disclaimer", href: "/safety" },
  },
  closingLinks: [
    { label: "Join as a Chi Chi", body: "Free, from anywhere.", href: "/models" },
    {
      label: "Become a founding provider",
      body: "Agree to the standard and join the pilot.",
      href: "/providers",
    },
  ],
};
