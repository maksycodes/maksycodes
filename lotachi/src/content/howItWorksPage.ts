
export const howItWorksPage = {
  metaTitle: "How It Works",
  metaDescription: "How LOTACHI connects model opportunities with the right people.",
  eyebrow: "How It Works",
  heading: "From finding a session to aftercare.",
  intro: "You join, we match you with a beauty professional who needs a treatment model, and you get the treatment free or discounted. Here's what's live today, and what's still being built.",

  // The page's status key: a compact three-way legend (not a fourth
  // "intended experience" card: that's the page's overarching narrative,
  // carried by this heading/intro instead). Reused by each stage below.
  statusLegend: {
    disclosure: "Model registration is open worldwide. In our London and Essex pilot, we match models with providers by hand. The LOTACHI marketplace is in development, not live.",
  },

  stageLegend: [
    { status: "now" as const, body: "Available today." },
    { status: "pilot" as const, body: "Being tested by hand with our founding community in London and Essex." },
    { status: "planned" as const, body: "Not built yet." },
  ],

  // Every stage gets exactly one accurate status: none of the five is
  // genuinely live yet, so none uses "now" (that status exists for the
  // legend above and for other pages, not for a stage here).
  stages: [
    {
      number: "01",
      id: "discover",
      name: "Discover",
      status: "pilot" as const,
      sentence: "Tell us what you're interested in, where you are and when you're free.",
      todayLabel: "During the pilot:",
      todayBody: "We match you to providers by hand; it isn't automated yet.",
    },
    {
      number: "02",
      id: "connect",
      name: "Connect",
      status: "pilot" as const,
      sentence: "See what a provider is asking for, and whether you might be a fit.",
      todayLabel: "During the pilot:",
      todayBody: "The provider always confirms suitability directly, never LOTACHI and never from photos.",
    },
    {
      number: "03",
      id: "book",
      name: "Book",
      status: "pilot" as const,
      sentence: "The price is confirmed upfront, and any cost goes straight to the provider.",
      todayLabel: "During the pilot:",
      todayBody: "We introduce you and the provider confirms. Booking on LOTACHI is planned.",
    },
    {
      number: "04",
      id: "attend",
      name: "Attend",
      status: "pilot" as const,
      sentence: "Go knowing who's treating you, who's supervising, and what to expect.",
      todayLabel: "During the pilot:",
      todayBody: "Photo or video consent is always asked separately from treatment consent.",
    },
    {
      number: "05",
      id: "aftercare",
      name: "Aftercare",
      status: "planned" as const,
      sentence: "Leave with written aftercare and a way to reach your provider if something comes up.",
      todayLabel: "Not built yet:",
      todayBody: "Until then, ask your provider for aftercare directly.",
    },
  ],

  note: "Where clinical judgement applies, the final decision always sits with the provider.",

  whatsNext: {
    label: "What's next",
    intro: "None of this is live yet. The pilot decides what comes first.",
    items: [
      { heading: "Opportunity alerts", body: "A message when an opportunity matches what you want." },
      { heading: "Near you", body: "Opportunities sorted by how far they are from you." },
      { heading: "Last-minute slots", body: "First word on short-notice spaces providers need to fill." },
      { heading: "Booking in one place", body: "See and manage all your sessions in one place." },
      { heading: "Reminders", body: "A nudge before each session, with the details you need." },
      { heading: "Reviews", body: "Feedback from other Chi Chis before you say yes." },
    ],
  },

};

// Moved from the homepage (19 Dec, concise homepage brief): the four kinds
// of opportunity, and what photos and video are for. The homepage keeps a
// two-sentence answer and links here (#opportunity-types). Never implies
// photos are automatically public, or that agreeing to a treatment is
// agreeing to photos.
export const opportunityTypes = {
  id: "opportunity-types",
  eyebrow: "Kinds of opportunity",
  heading: "Why would a treatment be free or discounted?",
  intro:
    "Beauty professionals need real people to work on. When you're their treatment model, you give your time, and the treatment is free or at a reduced model price. Opportunities usually fall into four kinds.",
  mediaPanel: {
    id: "photos-and-video",
    heading: "About photos and video",
    body: "Some opportunities involve photos or video. They might be for a private consultation, treatment records, an assessment, teaching, a portfolio or public content. Many opportunities don't involve any.",
    points: [
      "Before you agree, the provider should tell you what any photos are for, who will see them and whether they're optional.",
      "Agreeing to a treatment never means agreeing to photos. That's always a separate choice.",
    ],
  },
  // Each card says what photos or video are usually for in that kind of
  // opportunity, if there are any at all.
  mediaLabel: "Photos and video",
  items: [
    {
      label: "Practical training",
      body: "Students and trainees practise what they're learning, usually with a qualified tutor supervising.",
      media: "If any are taken, usually for training records or an assessment by the tutor.",
      image: { src: "/for-providers/hero.jpg", alt: "A gloved practitioner working on a client's brows in a bright studio" },
    },
    {
      label: "Professional development",
      body: "Qualified professionals practise a new technique or service before offering it to paying clients.",
      media: "If any are taken, often private before-and-after records for the professional.",
      image: { src: "/for-providers/who-hair-barbers.jpg", alt: "A barber in an apron trimming an older client's beard" },
    },
    {
      label: "Demonstrations",
      body: "Educators and brands show a technique or product, sometimes in front of a small audience of professionals.",
      media: "The audience watches live. Any filming, for teaching or promotion, should be explained and agreed separately.",
      image: { src: "/for-providers/who-educators.jpg", alt: "An educator demonstrating a makeup technique on a model in front of a seated audience" },
    },
    {
      label: "Portfolio and content",
      body: "Professionals build a portfolio or make content to show their work.",
      media: "Photos are usually the point, and may be shared publicly, but only with your separate agreement.",
      image: { src: "/for-providers/who-independent.jpg", alt: "A smiling makeup artist working with a brush" },
    },
  ],
  status: "Examples of the opportunities LOTACHI is being built for. Nothing is bookable yet.",
};
