// The eight commitments are grouped under the four moments of a session.
// Numbering (01-08) runs in this order, so keep the moments in sequence.
// Commitment wording is the founder-approved text: don't edit it casually.
export const standardsPage = {
  metaTitle: "Our Standards: The LOTACHI Model Care Standard",
  metaDescription: "What LOTACHI expects from every provider recruiting through the platform.",
  eyebrow: "Our standards",
  heading: "The LOTACHI Model Care Standard",
  intro:
    "What we ask of every provider, written down. Not a certification, and still evolving.",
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
    heading: "When something isn't right.",
    // Founder copy (D-29). Describes what LOTACHI *may* do, with no fixed
    // sequence, timeline or promised outcome: the escalation process itself
    // hasn't been established yet, so never present it as a set procedure.
    // Never imply LOTACHI investigates clinical negligence or guarantees outcomes.
    body: "If an experience falls short of our Model Care Standard, we want to hear about it. You can raise a concern with LOTACHI, and we will review it within the scope of our marketplace responsibilities.",
    howHeading: "How to raise a concern",
    actionsHeading: "What we may do",
    how: [
      "Use the contact form and tell us what happened, when, and with which provider.",
      "You don't need proof to raise a concern.",
      "Treatment-related concerns should also be raised directly with the responsible provider.",
    ],
    actionsIntro:
      "Where appropriate, we may request further information or take action regarding a provider's participation on LOTACHI. Depending on what we find, that could include:",
    actions: [
      "asking the provider for their account",
      "asking them to put something right, such as clearer pricing, disclosure or consent",
      "pausing or removing their opportunities on LOTACHI",
      "suspending them from LOTACHI",
    ],
    clinicalNote:
      "LOTACHI doesn't investigate clinical negligence or guarantee clinical outcomes. If you're hurt or unwell after a treatment, get medical help first (999 in an emergency, or NHS 111 in the UK) and tell the provider. Clinical complaints can also go to the provider's professional or regulatory body. We'd still like to hear from you.",
    cta: { label: "Raise a concern", href: "/contact?reason=concern#contact-form" },
  },
  // Founder-approved replacement for "Still a draft, and we'll say so" (D-29).
  // The legal limits (not legally reviewed, not an accreditation, no outcome
  // guarantee, can't yet verify every provider) must stay in this block.
  status: {
    heading: "A standard that grows with us.",
    body: "The Model Care Standard is our written framework for transparency, respect and accountability. We continue to refine it as LOTACHI develops. It remains subject to full legal review and is not an independent accreditation or guarantee of treatment outcomes.",
    limits:
      "We can't yet independently verify that every provider meets every point. Our Safety & Marketplace Disclaimer sets out how responsibility works while LOTACHI is pre-launch.",
    cta: { label: "Read our Marketplace Disclaimer", href: "/safety" },
  },
};
