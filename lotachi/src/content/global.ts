// Global site configuration: name, contact details, form endpoints, social
// links and the nav/footer structure used on every page. Page-specific copy
// lives in the other files in this folder (home.ts, models.ts, etc).

export const siteConfig = {
  name: "LOTACHI",
  domain: "lotachi.com",
  tagline: "Free and discounted model opportunities, open to everyone.",
  // Concise brand descriptor for metadata, social sharing and footer/About
  // copy; not used as a competing second headline in the hero.
  descriptor: "A global beauty opportunity marketplace, piloting in London. Early access, open worldwide.",
  description:
    "Free and discounted hair, beauty, aesthetics, nails and SPMU model opportunities with supervised students, piloting in and around London. No photos required, any age, look or skin type. LOTACHI connects providers with the Chi Chis they need. Early access open worldwide.",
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

export const nav = {
  // Simplified to the approved concept's five-link nav + single CTA.
  // "Discover" points at a homepage section; the other four keep their
  // existing dedicated pages (just relabelled). Pages not linked here any
  // more (About, FAQ, Contact, For Brands) still exist and are reachable
  // from the footer.
  links: [
    { label: "Discover", href: "/#explore" },
    { label: "How it works", href: "/how-it-works" },
    { label: "For Models", href: "/for-models" },
    { label: "Model Care Standard", href: "/standards" },
    { label: "For partners", href: "/for-providers" },
  ],
  // The header's one CTA (the approved concept's "Join free" button).
  ctaJoin: { label: "Join free", href: "/models" },
  // Reused as generic CTA copy elsewhere on the site (e.g. the How It Works
  // page), independent of what the header itself renders.
  ctaModel: { label: "Join Early Access", href: "/models" },
  ctaProvider: { label: "Become a Founding Provider", href: "/providers" },
};

export const footer = {
  columns: [
    {
      heading: "LOTACHI",
      links: [
        { label: "About", href: "/about" },
        { label: "How It Works", href: "/how-it-works" },
        { label: "Our Standards", href: "/standards" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      heading: "Get involved",
      links: [
        { label: "Join Early Access", href: "/models" },
        { label: "Become a Founding Provider", href: "/providers" },
        { label: "For Brands", href: "/brands" },
        { label: "Help shape LOTACHI", href: "/contact#feedback" },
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
    // Founder decision B (17 Dec): 1,000 sign-ups is an indicative demand
    // signal, not a launch promise.
    successMessage: "Thanks, you're subscribed. Every sign-up near you helps show there's demand: around 1,000 in an area is a strong signal for us. Share LOTACHI with friends nearby.",
  },
  copyright: `© ${new Date().getFullYear()} LOTACHI. All rights reserved.`,
  status: "LOTACHI is in early access, piloting in London. The marketplace is not yet live.",
};
