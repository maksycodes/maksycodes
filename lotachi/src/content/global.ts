// Global site configuration: name, contact details, form endpoints, social
// links and the nav/footer structure used on every page. Page-specific copy
// lives in the other files in this folder (home.ts, models.ts, etc).

export const siteConfig = {
  name: "LOTACHI",
  domain: "lotachi.com",
  tagline: "Free and discounted model opportunities, open to everyone.",
  // Concise brand descriptor for metadata, social sharing and footer/About
  // copy; not used as a competing second headline in the hero.
  descriptor: "A global beauty opportunity platform, piloting in London and Essex. Model registration open worldwide.",
  description:
    "Free and discounted beauty treatments for everyday people who become treatment models. Piloting in London and Essex; register free from anywhere, 18+.",
  emails: {
    general: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@lotachi.com",
    providers: process.env.NEXT_PUBLIC_PROVIDER_EMAIL || "providers@lotachi.com",
  },
  formspree: {
    modelFormId: process.env.NEXT_PUBLIC_FORMSPREE_MODEL_FORM_ID || "",
    providerFormId: process.env.NEXT_PUBLIC_FORMSPREE_PROVIDER_FORM_ID || "",
    brandFormId: process.env.NEXT_PUBLIC_FORMSPREE_BRAND_FORM_ID || "",
    contactFormId: process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_FORM_ID || "",
  },
  social: {
    tiktok: "https://www.tiktok.com/@joinlotachi",
    instagram: "https://www.instagram.com/joinlotachi",
    youtube: "https://www.youtube.com/@joinlotachi",
    linkedin: "https://www.linkedin.com/company/lotachi/",
    // Was a share-link redirect (facebook.com/share/...); replaced with the
    // canonical page URL it resolves to, so the link doesn't depend on that
    // redirect staying valid.
    facebook: "https://www.facebook.com/p/Lotachi-61592728337930/",
  },
};

// One wording per audience action, used everywhere (founder brief, 17 Dec,
// item 8): consumer registration, London pilot applications, international
// provider interest and brand partnership enquiries stay distinct.
// Consumer CTA (19 Dec): "Join Early Access" implied access to a working
// marketplace. People are registering as treatment models, so the primary
// CTA is "Become a LOTACHI Model". Once a section has introduced "Chi Chi",
// it can use chiChiCommunity ("Become a Chi Chi") instead.
export const ctas = {
  chiChi: { label: "Become a LOTACHI Model", href: "/models", note: "Free to register, wherever you are." },
  chiChiCommunity: { label: "Become a Chi Chi", href: "/models" },
  londonPilot: { label: "Become a Founding Provider", href: "/providers", note: "London and Essex pilot. Places are limited." },
  international: {
    label: "Register international interest",
    href: "/providers/international",
    note: "Providers outside the UK. No pilot place, pricing or dates yet.",
  },
  brand: { label: "Discuss a brand partnership", href: "/brands#brand-form" },
  concern: { label: "Raise a concern", href: "/contact?reason=concern#contact-form" },
};

export const nav = {
  // First-time visitor pass (19 Dec): Discover, For Models, then two menus
  // (For Businesses, About us), then the one CTA. "About us" groups the
  // founder story with the pages a newcomer looks for before joining.
  links: [
    { label: "Discover", href: "/#explore" },
    { label: "For Models", href: "/for-models" },
  ],
  businessMenu: {
    label: "For Businesses",
    items: [
      {
        label: "Find models",
        body: "Academies, salons, clinics and independent professionals.",
        href: "/for-providers",
      },
      {
        label: "Brand partnerships",
        body: "Manufacturers, distributors and professional brands.",
        href: "/brands",
      },
      {
        label: "International enquiries",
        body: "Providers outside the UK: register your interest for your market.",
        href: "/providers/international",
      },
      {
        label: "LOTACHI in the US",
        body: "We're exploring the US. Schools, salons and professionals can register interest.",
        href: "/us",
      },
    ],
  },
  aboutMenu: {
    label: "About us",
    items: [
      { label: "Our Story", body: "Why our founder started LOTACHI.", href: "/about" },
      { label: "How It Works", body: "What happens, from joining to your treatment.", href: "/how-it-works" },
      { label: "Model Care Standard", body: "What every pilot provider agrees to.", href: "/standards" },
      { label: "FAQ", body: "Answers for first-timers, providers and brands.", href: "/faq" },
      { label: "Contact", body: "Questions, feedback or a concern.", href: "/contact" },
    ],
  },
  // The header's one CTA.
  ctaJoin: ctas.chiChi,
};

export const footer = {
  columns: [
    {
      heading: "LOTACHI",
      links: [
        { label: "Our Story", href: "/about" },
        { label: "How It Works", href: "/how-it-works" },
        { label: "Model Care Standard", href: "/standards" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      heading: "Get involved",
      links: [
        { label: "Become a LOTACHI Model", href: "/models" },
        { label: "Become a Founding Provider", href: "/providers" },
        { label: "Register international interest", href: "/providers/international" },
        { label: "Brand partnerships", href: "/brands" },
        { label: "LOTACHI in the US", href: "/us" },
        { label: "Raise a concern", href: "/contact?reason=concern#contact-form" },
        { label: "Help shape LOTACHI", href: "/contact?reason=feedback#contact-form" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Use", href: "/terms" },
        { label: "Provider Terms", href: "/provider-terms" },
        { label: "Cookie Policy", href: "/cookies" },
        { label: "Cookie settings", href: "#cookie-settings" },
        { label: "Marketplace Disclaimer", href: "/safety" },
      ],
    },
  ],
  emailCapture: {
    heading: "Stay in the loop",
    body: "Get occasional updates as LOTACHI develops. No spam.",
    placeholder: "Your email address",
    submitLabel: "Subscribe",
    // Shown under every "Get updates" form (legal audit, 20 Dec): it had no
    // privacy link or unsubscribe line.
    privacyNote: { before: "Unsubscribe any time. See our ", linkLabel: "Privacy Policy", href: "/privacy", after: "." },
    // Founder decision B (17 Dec): 1,000 sign-ups is an indicative demand
    // signal, not a launch promise.
    successMessage: "Thanks, you're subscribed. Every sign-up near you helps show there's demand: around 1,000 in an area is a strong signal for us. Share LOTACHI with friends nearby.",
  },
  copyright: `© ${new Date().getFullYear()} LOTACHI. All rights reserved.`,
  status: "Model registration is open worldwide. We're piloting in and around London and Essex, and the LOTACHI marketplace is in development, not live.",
};
