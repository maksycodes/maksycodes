// The eight commitments are grouped under the four moments of a session.
// They're unnumbered (founder audit, 19 Dec: no decorative or duplicated
// numbering). Commitment wording is the founder-approved text: don't edit
// it casually.
export const standardsPage = {
  metaTitle: "The Model Care Standard",
  metaDescription: "What LOTACHI expects from every provider recruiting through the platform.",
  eyebrow: "Our standards",
  heading: "The LOTACHI Model Care Standard",
  intro:
    "Our written policy for every provider who recruits models through LOTACHI. Not a certification, and still evolving.",
  // Founder audit (19 Dec, item 10): the standard covers student-led and
  // qualified opportunities alike.
  scope:
    "It applies to every opportunity on LOTACHI, whether a student, a newly qualified practitioner or an experienced professional is treating you.",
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
          // Founder's principle (20 Dec), verbatim: it covers every model,
          // not only people supporting student training.
          body: "Every LOTACHI model deserves the same dignity, respect and standard of care, regardless of the price they pay or the purpose of the session.",
        },
      ],
    },
  ],
  fallsShort: {
    id: "concerns",
    heading: "When something isn't right.",
    // Founder copy (D-29). Describes what LOTACHI *may* do, with no fixed
    // sequence, timeline or promised outcome: the escalation process itself
    // hasn't been established yet, so never present it as a set procedure.
    // Never imply LOTACHI investigates clinical negligence or guarantees outcomes.
    body: "If an experience falls short of our Model Care Standard, we want to hear about it. You can raise a concern with LOTACHI, and we will review it within the scope of our marketplace responsibilities.",
    cta: { label: "Raise a concern", href: "/contact?reason=concern#contact-form" },
    ctaNote: "You don't need proof to raise a concern.",
    // Six short explanations, always visible (founder audit, item 10). The
    // suspension wording mirrors Provider Terms "Suspension or removal", and
    // the verification wording mirrors the Safety Disclaimer "Verification".
    blocks: [
      {
        heading: "How to raise a concern",
        items: [
          "Use the contact form: tell us what happened, when, and with which provider.",
          "Raise treatment concerns with the provider too: they're responsible for aftercare.",
        ],
      },
      {
        heading: "What we review",
        body: "How a provider meets this standard on LOTACHI: pricing, disclosure, consent, cancellation, respect, and how they handle complaints. We don't review clinical decisions.",
      },
      {
        heading: "What providers are responsible for",
        body: "Consultation and any patch test, deciding whether a treatment suits you, treatment and photo consent, the treatment itself, supervising trainees, and aftercare.",
      },
      {
        heading: "What we may do",
        intro: "Where appropriate, we may:",
        items: [
          "ask the provider for their account",
          "ask them to put something right, such as clearer pricing, disclosure or consent",
          "pause or remove their opportunities on LOTACHI",
          "suspend or remove them from LOTACHI",
        ],
      },
      {
        heading: "What we check, and what we don't",
        body: "Providers self-attest to their qualifications, supervision and insurance, and agree to show evidence if we ask. That's a confirmation they give us, not an independent check. Where we have checked something, we'll say so.",
      },
      {
        heading: "No clinical advice or guarantees",
        body: "LOTACHI doesn't give clinical advice, investigate clinical negligence or guarantee outcomes. Clinical complaints can also go to the provider's professional or regulatory body.",
      },
    ],
    emergency: {
      heading: "If you're hurt or unwell after a treatment",
      body: "Get medical help first, then tell the provider.",
      regions: [
        { label: "UK", body: "Call 999 in an emergency, or NHS 111 for urgent advice." },
        { label: "US", body: "Call 911 in an emergency, or contact your doctor." },
        { label: "Elsewhere", body: "Call your local emergency number." },
      ],
    },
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
