
export const howItWorksPage = {
  metaTitle: "How It Works",
  metaDescription: "How LOTACHI connects model opportunities with the right people.",
  eyebrow: "How It Works",
  heading: "From finding a session to aftercare.",
  intro: "Register, get matched with a professional who needs a treatment model, and get the treatment free or discounted.",

  // The status key. The registration / pilot / marketplace split is in the
  // closing band's "Where LOTACHI is today" list, so it isn't repeated here.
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
      sentence: "Tell us what interests you, where you are and when you're free.",
      todayLabel: "During the pilot:",
      todayBody: "We'll match you with providers by hand. Matching hasn't started yet.",
    },
    {
      number: "02",
      id: "connect",
      name: "Connect",
      status: "pilot" as const,
      sentence: "See what a provider is asking for and whether you might be a fit.",
      todayLabel: "During the pilot:",
      todayBody: "The provider confirms suitability, never LOTACHI and never from photos.",
    },
    {
      number: "03",
      id: "book",
      name: "Book",
      status: "pilot" as const,
      sentence: "The price is confirmed upfront; any cost goes straight to the provider.",
      todayLabel: "During the pilot:",
      todayBody: "We introduce you; the provider confirms. Booking on LOTACHI is planned.",
    },
    {
      number: "04",
      id: "attend",
      name: "Attend",
      status: "pilot" as const,
      sentence: "Go knowing who's treating you, who's supervising and what to expect.",
      todayLabel: "During the pilot:",
      todayBody: "Promotional photo or video consent is asked separately from treatment consent.",
    },
    {
      number: "05",
      id: "aftercare",
      name: "Aftercare",
      // Aftercare is the provider's responsibility today, not a future
      // feature (founder, 20 Dec). Only delivering and storing aftercare
      // notes in LOTACHI is planned.
      status: "pilot" as const,
      sentence: "Your provider gives you aftercare advice and stays your contact if something comes up.",
      todayLabel: "During the pilot:",
      todayBody: "Aftercare comes from your provider directly. Keeping aftercare notes in LOTACHI is planned.",
    },
  ],

  note: "Where clinical judgement applies, the final decision always sits with the provider.",

  whatsNext: {
    label: "What's next",
    intro: "None of this is live yet.",
    items: [
      { heading: "Opportunity alerts", body: "A message when something near you matches." },
      { heading: "Last-minute slots", body: "First word on short-notice spaces." },
      { heading: "Booking and reminders", body: "Your sessions in one place, with reminders." },
      { heading: "Aftercare notes and reviews", body: "Your provider's aftercare saved in LOTACHI, and feedback from other Chi Chis." },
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
    "Professionals need real people to train on, demonstrate on or build portfolios with. You give your time; the treatment is free or at a reduced model price.",
  // Explained before the examples (founder brief, 20 Dec): why photos or
  // video might be requested, by purpose. No claim about how often.
  mediaPanel: {
    id: "photos-and-video",
    heading: "Why photos or video might be requested",
    purposes: [
      { term: "Consultation and treatment records", body: "Kept privately by the provider as part of your treatment record." },
      { term: "Training and assessment records", body: "Seen by tutors or assessors checking a student's work." },
      { term: "Educational demonstrations", body: "Used to teach other professionals." },
      { term: "Professional portfolios", body: "Used by the professional to show their work." },
      { term: "Social media, advertising and promotion", body: "Shared publicly to promote a professional, business or brand." },
    ],
    points: [
      "Any photo or video requirement should be explained before you agree: what it's for, who will see it and whether it's optional.",
      "Agreeing to a treatment never means agreeing to promotional photos or video. That needs your separate consent.",
    ],
  },
  // Each card says what photos or video would be for in that kind of
  // opportunity, without saying how often they're needed.
  mediaLabel: "Photos and video",
  items: [
    {
      label: "Practical training",
      body: "Students practise what they're learning, usually with a qualified tutor supervising.",
      media: "If requested, for training or assessment records.",
      image: { src: "/for-providers/hero.jpg", alt: "A gloved practitioner working on a client's brows in a bright studio" },
    },
    {
      label: "Professional development",
      body: "Qualified professionals practise a new technique before offering it to clients.",
      media: "If requested, private treatment records, or portfolio use with your agreement.",
      image: { src: "/for-providers/who-hair-barbers.jpg", alt: "A barber in an apron trimming an older client's beard" },
    },
    {
      label: "Demonstrations",
      body: "Educators and brands show a technique or product to other professionals.",
      media: "If filmed, for teaching. Promotional use needs your separate consent.",
      image: { src: "/for-providers/who-educators.jpg", alt: "An educator demonstrating a makeup technique on a model in front of a seated audience" },
    },
    {
      label: "Portfolio and content",
      body: "Professionals build a portfolio or content to show their work.",
      media: "Photos are the purpose. Public sharing needs your separate consent.",
      image: { src: "/for-providers/who-independent.jpg", alt: "A smiling makeup artist working with a brush" },
    },
  ],
  status: "Examples of the opportunities LOTACHI is being built for. Nothing is bookable yet.",
};
