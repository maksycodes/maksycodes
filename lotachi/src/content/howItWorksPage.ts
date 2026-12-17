import { ctas } from "./global";

export const howItWorksPage = {
  metaTitle: "How It Works",
  metaDescription: "How LOTACHI connects model opportunities with the right people.",
  eyebrow: "How It Works",
  heading: "From finding a session to aftercare.",
  intro: "What happens at each step, and what's live today versus still being built.",

  // The page's status key: a compact three-way legend (not a fourth
  // "intended experience" card: that's the page's overarching narrative,
  // carried by this heading/intro instead). Reused by each stage below.
  statusLegend: {
    disclosure: "Early access is open worldwide. The pilot runs in and around London. The marketplace is not yet live.",
  },

  stageLegend: [
    { status: "now" as const, body: "Available today." },
    { status: "pilot" as const, body: "Being tested by hand with our founding community in London." },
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
      todayBody: "We make the introduction and the provider confirms with you. Booking inside LOTACHI is planned.",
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
      todayBody: "Providers will attach aftercare to every booking. Until then, ask your provider for it directly.",
    },
  ],

  note: "Where clinical judgement applies, the final decision always sits with the provider.",

  whatsNext: {
    label: "What's next",
    intro: "None of this is live yet. What we build depends on what the pilot teaches us.",
    items: [
      { heading: "Opportunity alerts", body: "Hear about matches as they come up." },
      { heading: "Near you", body: "Find what's close, wherever you are." },
      { heading: "Last-minute slots", body: "A heads-up on short-notice opportunities." },
      { heading: "Booking in one place", body: "Everything you've booked, together." },
      { heading: "Reminders", body: "So you don't miss a session." },
      { heading: "Reviews", body: "Honest feedback before you book." },
    ],
  },

  // Colour-blocked conversion panels (D-29), replacing two text links.
  whoItsFor: {
    forModels: {
      tone: "berry" as const,
      eyebrow: "For Chi Chis",
      heading: "Beauty, within reach.",
      body: "Discover free and discounted beauty opportunities. Become a founding Chi Chi.",
      items: [
        "Free and discounted treatments",
        "Training sessions and demonstrations",
        "Portfolio and last-minute opportunities",
      ],
      cta: { label: ctas.chiChi.label, href: ctas.chiChi.href },
      secondary: { label: "More for Chi Chis", href: "/for-models" },
      note: "Free to join, wherever you are. Availability varies by place and provider, and providers' own requirements apply.",
    },
    forProviders: {
      tone: "cherry" as const,
      eyebrow: "For providers",
      heading: "Your next model starts here.",
      body: "Spend less time searching and more time doing what you do best.",
      items: ["Academies and beauty schools", "Salons, clinics and med spas", "Hairdressers, barbers and independent professionals"],
      cta: { label: ctas.londonPilot.label, href: ctas.londonPilot.href },
      secondary: { label: "More for providers", href: "/for-providers" },
      note: "Founding-provider pilot in London. Provider interest welcomed worldwide.",
    },
  },
};
