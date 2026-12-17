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
    // Reporting and escalation process requested by the founder (17 Dec):
    // review, corrective action, restricted listings, suspension. Proportionate
    // steps, not a promise that every step happens every time. Never imply
    // LOTACHI investigates clinical negligence or guarantees outcomes. Still
    // covered by the "Still a draft" legal qualifier below.
    body: "Tell us if a provider doesn't meet the standard. What we do next depends on what we find.",
    steps: [
      {
        heading: "You tell us",
        body: "Use the contact form and say what happened, when, and with which provider. You don't need proof to raise a concern.",
      },
      {
        heading: "We review it",
        body: "We look at what you've told us, ask the provider for their account and check it against the standard. We'll tell you what happens next.",
      },
      {
        heading: "We ask for it to be put right",
        body: "If the provider fell short, we ask them to correct it, for example clearer pricing, disclosure or consent, and check that they have.",
      },
      {
        heading: "We restrict their opportunities",
        body: "For a serious or repeated concern, we can pause or remove a provider's opportunities on LOTACHI while it's resolved.",
      },
      {
        heading: "We suspend them",
        body: "If a provider can't or won't meet the standard, we can suspend them from LOTACHI.",
      },
    ],
    clinicalNote:
      "LOTACHI doesn't investigate clinical negligence or guarantee clinical outcomes. If you're hurt or unwell after a treatment, get medical help first (999 in an emergency, or NHS 111 in the UK) and tell the provider. Clinical complaints can also go to the provider's professional or regulatory body. We'd still like to hear from you.",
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
