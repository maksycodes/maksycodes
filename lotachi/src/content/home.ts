// Homepage copy.

import type { OpportunityListing } from "@/types/opportunity";
import { ctas } from "./global";
import type { CategoryId } from "./taxonomy";

export const hero = {
  badge: "Model registration open · London & Essex pilot",
  // The middle line ("discounted") is rendered in italic as the one
  // emphasis word per the approved concept's type system.
  headlineLines: ["Free and", "discounted", "beauty treatments."],
  headlineEmphasisIndex: 1,
  // First-time visitor feedback (19 Dec): say what LOTACHI is and how you
  // get the treatment before anything else, in plain words.
  explainer:
    "LOTACHI is a new marketplace for beauty model opportunities. You get a treatment free or discounted by being the treatment model for a beauty professional, academy, educator or brand.",
  // Shown as a prominent row under the explainer: the two worries a
  // first-time visitor has about the word "model".
  reassurances: ["No modelling experience needed", "No particular look required", "Free to register, 18+"],
  note: "Register from anywhere. We're piloting in London and Essex while the marketplace is in development. Registering doesn't book a treatment or guarantee an opportunity.",
  emailLabel: "Email address",
  emailPlaceholder: "you@example.com",
  // Canonical CTA labels live in global.ts (ctas). The hero form is the
  // consumer early-access sign-up, so it uses the Chi Chi label.
  // The hero now links to the real early-access registration form (/models)
  // rather than taking an email: the mailing list is a separate, clearly
  // labelled ask (closing band and footer).
  secondary: { label: "How it works", href: "/how-it-works" },
  ctaModel: { label: ctas.chiChi.label, href: ctas.chiChi.href },
  ctaProvider: { label: ctas.londonPilot.label, href: ctas.londonPilot.href },
  photo: {
    // Cropped (19 Dec) from the old composite, which had the inset portrait
    // and a "London pilot" badge baked into the pixels. One photograph only.
    src: "/home/hero-portrait.jpg",
    alt: "Close-up portrait of a woman with deep brown skin and natural coily hair in soft light",
    width: 697,
    height: 1300,
  },
};

// Directly under the hero (first-time visitor feedback, 19 Dec): why a
// treatment would be free or discounted, then four photo examples of the
// kinds of opportunity. Consumer benefit first, business reasons second.
// These are types of opportunity, not live listings. Photos are reused from
// other pages (none of them appear elsewhere on the homepage).
export const opportunityTypes = {
  id: "why-free",
  eyebrow: "New to treatment modelling?",
  heading: "Why would a treatment be free or discounted?",
  intro:
    "Beauty professionals need real people to work on. When you're their treatment model, you give your time, and the treatment is free or at a reduced model price.",
  // Shown above the cards (consumer feedback, 19 Dec): the bare frequency
  // tags ("Photos: sometimes") needed the explanation first. Never implies
  // photos are automatically public, or that agreeing to a treatment is
  // agreeing to photos.
  mediaPanel: {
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
      image: { src: "/for-providers/hero.jpg", alt: "A gloved practitioner working on a client's brows in a bright studio", width: 1350, height: 900 },
    },
    {
      label: "Professional development",
      body: "Qualified professionals practise a new technique or service before offering it to paying clients.",
      media: "If any are taken, often private before-and-after records for the professional.",
      image: { src: "/for-providers/who-hair-barbers.jpg", alt: "A barber in an apron trimming an older client's beard", width: 900, height: 1200 },
    },
    {
      label: "Demonstrations",
      body: "Educators and brands show a technique or product, sometimes in front of a small audience of professionals.",
      media: "The audience watches live. Any filming, for teaching or promotion, should be explained and agreed separately.",
      image: { src: "/for-providers/who-educators.jpg", alt: "An educator demonstrating a makeup technique on a model in front of a seated audience", width: 900, height: 1200 },
    },
    {
      label: "Portfolio and content",
      body: "Professionals build a portfolio or make content to show their work.",
      media: "Photos are usually the point, and may be shared publicly, but only with your separate agreement.",
      image: { src: "/for-providers/who-independent.jpg", alt: "A smiling makeup artist working with a brush", width: 900, height: 1200 },
    },
  ],
  status: "Examples of the opportunities LOTACHI is being built for. Nothing is bookable yet.",
};

// The homepage category explorer (founder brief, 19 Dec, item 3): all nine
// parent categories from the shared taxonomy (src/content/taxonomy.ts),
// each opening a short panel with what to expect and a link into early
// access with that category preselected. Nothing here implies a live
// opportunity: the panel always says so.
export const categoryExplorer = {
  eyebrow: "Explore by treatment",
  heading: "What would you like to try?",
  intro: "Choose a treatment type to see what opportunities usually involve.",
  offeredByLabel: "Usually offered by",
  // Shown for every category: the transparency every listing is designed to give.
  promise: "Before you agree, you'll see the price, who's treating you and who's supervising.",
  status: "Examples only. Nothing is bookable yet.",
  // {category} is replaced with the category label, lower-cased.
  joinLabel: "Become a LOTACHI Model",
  joinHint: "We'll preselect {category} for you.",
  exampleLabel: "See an illustrative example",
  // Images are 1:1 tiles. The three added on 19 Dec are listed in HANDOVER's
  // photo provenance table.
  items: [
    { id: "hair_barbering", image: { src: "/home/category-hair.jpg", alt: "A stylist blow-drying a client's curly hair against a pink backdrop", width: 463, height: 463 } },
    { id: "skincare_facials", image: { src: "/home/category-skin.jpg", alt: "A client reclined wearing a sheet face mask during a skin treatment", width: 450, height: 450 } },
    { id: "makeup", image: { src: "/home/category-makeup.jpg", alt: "A makeup artist brushing highlighter onto a client's cheek", width: 800, height: 800 } },
    { id: "nails", image: { src: "/home/category-nails.jpg", alt: "A nail technician's gloved hands resting over a client's freshly polished red nails", width: 450, height: 450 } },
    { id: "lashes_brows", image: { src: "/home/category-lashes-brows.jpg", alt: "A technician applying lash extensions with tweezers", width: 797, height: 1200 } },
    { id: "aesthetics", image: { src: "/home/category-aesthetics.jpg", alt: "A client reclined receiving a supervised skin treatment", width: 1200, height: 800 } },
    { id: "permanent_makeup", image: { src: "/home/category-permanent-makeup.jpg", alt: "A gloved practitioner mapping a client's brows before a permanent makeup treatment", width: 800, height: 800 } },
    { id: "massage_body", image: { src: "/home/category-massage.jpg", alt: "A therapist's hands giving a client a back massage", width: 600, height: 600 } },
    { id: "other_beauty_wellness", image: { src: "/home/category-other-wellness.jpg", alt: "A woman with braids relaxing with gold under-eye patches", width: 800, height: 800 } },
  ] as { id: CategoryId; image: { src: string; alt: string; width: number; height: number } }[],
};

// A compact founder strip on the homepage (first-time visitor pass, 19 Dec:
// make the founder story more prominent). Facts come from /about.
export const founderHome = {
  eyebrow: "Meet our founder",
  heading: "Beauty, possibility and a little more choice.",
  body: "Amaka Ananti, a software engineer and former professional makeup artist, founded LOTACHI after finding how hard it was to discover free and discounted treatment opportunities, or know what to expect from them.",
  photo: { src: "/founder-amaka.jpg", alt: "Amaka Ananti, founder of LOTACHI", width: 420, height: 420 },
  cta: { label: "Read our story", href: "/about" },
};

// Kept as `whereWeAre` (rather than folded into the two blocks below) only
// because SignupCounter.tsx imports `whereWeAre.signupCountTemplate`
// directly and is deliberately left untouched, it's real, live
// Vercel-Blob-backed functionality, not a mockup.
export const whereWeAre = {
  signupCountTemplate: "{count} people have registered as LOTACHI models",
};

export const whereWeAreToday = {
  eyebrow: "Where we are today",
  heading: "Building something better, together.",
  body: "We're building a global community around beauty opportunities: join us and help shape what's next.",
  checklist: [
    "Model registrations: worldwide",
    "Founding provider enquiries: worldwide",
    "Brand partnership enquiries: worldwide",
    "Initial pilot: in and around London and Essex",
  ],
  disclosure: "Free to join. Open worldwide. Initial pilot in and around London and Essex.",
  // Reuses the real hero CTA rather than inventing a new destination.
  cta: hero.ctaModel,
  // Deliberately no traction numbers here yet (registered Chi Chis, active
  // providers, placements, brand partnerships). This block is laid out so
  // a stats row can be added here once those are real and non-zero, see
  // StatusAudienceSection.tsx.
};

// Illustrative only, not live opportunities. No comparison "normal"
// prices: invented reference prices are a DMCC Act 2024 risk, so
// comparablePrice stays null until a real provider supplies a genuine one.
// Every card using this data
// must be labelled "Illustrative example: not a live listing" in the UI.
// Shaped to the OpportunityListing type (src/types/opportunity.ts) so the
// cards demonstrate the transparency a real listing is designed to provide.
// At least one example per launch category (Hair, Beauty, Aesthetics,
// Nails, SPMU).
// Titles follow a consistent "[context]: [specific treatment]" pattern,
// naming the actual technique (e.g. "BIAB") rather than a generic category
// description. `subcategory` carries that same specific treatment type;
// for Beauty/Aesthetics this is also what would let Skin become its own
// top-level category later if volume justifies it.
export const exampleOpportunities: OpportunityListing[] = [
  {
    id: "example-hair-urgent-colour",
    categoryId: "hair_barbering",
    subcategory: "Balayage",
    title: "Urgent training session: balayage colour correction",
    location: "London",
    reason: "Training",
    performedBy: "Final-stage hairdressing student",
    supervision: "Supervised throughout by a qualified tutor",
    priceType: "Free",
    modelPrice: "Free",
    comparablePrice: null,
    durationMinutes: 180,
    eligibility: ["Hair not chemically coloured within the last 4 weeks"],
    modelCharacteristicsSought: "Looking for a range of hair types and lengths, ask if you're unsure whether yours fits",
    media: { photosOrVideoTaken: true, usage: ["Training records", "Portfolio"], faceIdentifiable: false, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "This slot is last-minute, please only apply if you can definitely attend",
    notice: "Tomorrow",
  },
  {
    id: "example-beauty-chemical-peel",
    categoryId: "skincare_facials",
    subcategory: "Chemical peel",
    title: "Discounted training session: chemical peel",
    location: "London",
    reason: "Training",
    performedBy: "Beauty therapy student",
    supervision: "Supervised throughout by a qualified tutor",
    priceType: "Discounted",
    modelPrice: "£15",
    comparablePrice: null,
    durationMinutes: 60,
    eligibility: ["Full consultation carried out before anything proceeds", "No active skin infections in the treatment area"],
    modelCharacteristicsSought: null,
    media: { photosOrVideoTaken: true, usage: ["Training records"], faceIdentifiable: false, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "This week",
  },
  {
    id: "example-aesthetics-microneedling",
    categoryId: "aesthetics",
    subcategory: "Microneedling",
    title: "Discounted training session: microneedling",
    location: "London",
    reason: "Training",
    performedBy: "Aesthetics practitioner in training",
    supervision: "Supervised throughout by a qualified aesthetics tutor",
    priceType: "Discounted",
    modelPrice: "£25",
    comparablePrice: null,
    durationMinutes: 60,
    eligibility: ["Full consultation carried out before anything proceeds", "No active skin infections or recent sunburn in the treatment area"],
    modelCharacteristicsSought: null,
    media: { photosOrVideoTaken: true, usage: ["Clinical notes", "Training records"], faceIdentifiable: true, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "This week",
  },
  {
    id: "example-nails-newly-qualified",
    categoryId: "nails",
    subcategory: "BIAB",
    title: "Newly qualified practitioner: BIAB (builder gel) nails",
    location: "London",
    reason: "Newly qualified practitioner",
    performedBy: "Newly qualified nail technician",
    supervision: "Salon owner available on-site throughout",
    priceType: "Discounted",
    modelPrice: "£20",
    comparablePrice: null,
    durationMinutes: 60,
    eligibility: ["No known nail or skin conditions affecting the treatment area"],
    modelCharacteristicsSought: null,
    media: { photosOrVideoTaken: false, usage: [], faceIdentifiable: false, requiresSeparateConsent: false },
    aftercareProvided: true,
    cancellationPolicy: "Please give at least 24 hours' notice",
    notice: "Next 2 weeks",
  },
  {
    id: "example-hair-independent-portfolio",
    categoryId: "hair_barbering",
    subcategory: "Creative colour",
    title: "Portfolio session: creative colour from an independent hairdresser",
    location: "London",
    reason: "Portfolio",
    performedBy: "Independent, self-employed hairdresser",
    supervision: "Independently delivered; no academy, clinic or employer oversight",
    priceType: "Discounted",
    modelPrice: "£20",
    comparablePrice: null,
    durationMinutes: 90,
    eligibility: ["Hair not chemically treated within the last 2 weeks"],
    modelCharacteristicsSought: "Looking for a range of hair lengths and textures for portfolio variety",
    media: { photosOrVideoTaken: true, usage: ["Portfolio", "Social media"], faceIdentifiable: true, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "Flexible dates",
  },
  {
    id: "example-spmu-lash-lift",
    categoryId: "lashes_brows",
    subcategory: "Lash lift & tint",
    title: "Portfolio session: lash lift and tint",
    location: "London",
    reason: "Portfolio",
    performedBy: "Newly qualified lash and brow technician",
    supervision: "Working independently as a newly qualified practitioner; academy remains available for support",
    priceType: "Free",
    modelPrice: "Free",
    comparablePrice: null,
    durationMinutes: 60,
    eligibility: ["No active eye infections", "No lash extensions currently worn"],
    modelCharacteristicsSought: "Looking for a range of lash lengths and skin tones for portfolio variety",
    media: { photosOrVideoTaken: true, usage: ["Portfolio", "Social media"], faceIdentifiable: true, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "Flexible dates",
  },
  {
    id: "example-massage-wood-therapy",
    categoryId: "massage_body",
    subcategory: "Wood therapy",
    title: "Discounted training session: wood therapy massage",
    location: "London",
    reason: "Training",
    performedBy: "Massage therapy student",
    supervision: "Supervised throughout by a qualified tutor",
    priceType: "Discounted",
    modelPrice: "£25",
    comparablePrice: null,
    durationMinutes: 60,
    eligibility: ["No known circulatory conditions or recent injuries in the treatment area", "Not currently pregnant"],
    modelCharacteristicsSought: null,
    media: { photosOrVideoTaken: true, usage: ["Training records"], faceIdentifiable: false, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "At least 24 hours' notice requested",
    notice: "This week",
  },
  // TODO: founder/photo to confirm, needs a genuine nanoblading reference
  // photo (a blade tool creating hair-stroke marks) before this is added to
  // opportunityDiscovery.items below; the lash-lift photo above was
  // previously mislabelled as nanoblading and has been corrected.
  {
    id: "example-spmu-portfolio-brows",
    categoryId: "permanent_makeup",
    subcategory: "Nanoblading",
    title: "Portfolio session: nanobladed brows",
    location: "London",
    reason: "Portfolio",
    performedBy: "Newly qualified permanent makeup practitioner",
    supervision: "Working independently as a newly qualified practitioner; academy remains available for support",
    priceType: "Free",
    modelPrice: "Free",
    comparablePrice: null,
    durationMinutes: 120,
    eligibility: ["Not currently pregnant or breastfeeding", "No previous permanent makeup in the treatment area"],
    modelCharacteristicsSought: "Looking for a range of brow shapes and skin tones for portfolio variety",
    media: { photosOrVideoTaken: true, usage: ["Portfolio", "Social media"], faceIdentifiable: true, requiresSeparateConsent: true },
    aftercareProvided: true,
    cancellationPolicy: "This slot is last-minute, please only apply if you can definitely attend",
    notice: "Last-minute",
  },
];

// Photo credits: Pexels stock photography (free for commercial use, no
// attribution legally required). Confirm or relicense with fully bespoke
// photography before public launch if the founder wants original imagery.
export const opportunityDiscovery = {
  eyebrow: "A preview of the LOTACHI experience",
  // Deliberately not "Your next discovery" or "Browse": these are
  // illustrative examples, not a bookable listings feed.
  heading: "What an opportunity looks like",
  // Bold lead-in + plain rest, matching the shorter homepage's helper-text
  // pattern used across this rebuild.
  subheading: "Illustrative examples.",
  subheadingRest: "Nothing here can be booked yet.",
  cardBadge: "Example · not bookable",
  showAllLabel: "Show all examples",
  priceLabel: "Model price",
  // Shown when a category filter (wired up in Part 5) matches nothing.
  emptyState: "No examples for {category} yet. Register as a LOTACHI model and tell us you're interested.",
  expandLabel: "What to expect",
  // Appended to each card's "What to expect" list from the listing data, so
  // every example shows its purpose and requirements (founder decision G).
  purposeLabel: "Purpose",
  requirementsLabel: "Requirements",
  // Five of the exampleOpportunities above, matched to the photos sourced
  // for this section. Deliberately not all free (one is £20): an all-free
  // preview read as unrealistic in review. Includes one
  // independently-delivered opportunity alongside the academy-based
  // examples, so an independent professional sees themselves represented,
  // not only training academies and clinics. Covers all five launch
  // categories at least once. Only the first three show by default, the
  // rest stay in this array so the category filter (Part 5) has something
  // to reveal.
  //
  // `metaLine` condenses the old two-row "Performed by" / "Supervision"
  // fields into the single line the shorter card design now shows.
  items: [
    {
      opportunityId: "example-beauty-chemical-peel",
      metaLine: "Beauty therapy student · tutor present",
      // "What happens" line is illustrative placeholder copy. TODO: founder
      // to confirm or rewrite once a real chemical-peel example is sourced.
      // Duration and supervision lines are the real exampleOpportunities
      // fields, just in longer form.
      whatToExpect: [
        "Session length: about 1 hour.",
        "A tutor stays with you throughout and checks in before, during and after.",
        "What happens: a consultation and patch test, then the peel applied in stages with time to settle between each.",
      ],
      image: {
        src: "/home/opportunity-chemical-peel.jpg",
        alt: "A Chi Chi receiving a supervised chemical peel treatment",
        width: 1200,
        height: 1800,
      },
    },
    {
      opportunityId: "example-hair-urgent-colour",
      metaLine: "Final-year student · educator present",
      // Placeholder "what happens" line. TODO: founder to confirm wording.
      whatToExpect: [
        "Session length: about 3 hours.",
        "An educator supervises the whole appointment.",
        "What happens: a colour consultation, then correction work in sections, with breaks built in.",
      ],
      image: {
        src: "/home/opportunity-balayage.jpg",
        alt: "A Chi Chi receiving a supervised balayage colour application",
        width: 1800,
        height: 1200,
      },
    },
    {
      opportunityId: "example-nails-newly-qualified",
      metaLine: "Newly qualified technician · salon owner on-site",
      // Placeholder "what happens" line. TODO: founder to confirm wording.
      whatToExpect: [
        "Session length: about 1 hour.",
        "The salon owner is on-site for the whole appointment.",
        "What happens: nail prep, then builder gel (BIAB) applied and shaped to your preferred length.",
      ],
      image: {
        src: "/home/opportunity-biab.jpg",
        alt: "A nail technician applying BIAB gel polish to a client's nails",
        width: 1120,
        height: 1400,
      },
    },
    {
      opportunityId: "example-hair-independent-portfolio",
      metaLine: "Independent hairdresser · no academy oversight",
      // Placeholder "what happens" line. TODO: founder to confirm wording.
      whatToExpect: [
        "Session length: about 1.5 hours.",
        "Delivered independently: no academy or clinic oversight.",
        "What happens: a consultation on the look you're both going for, then the colour work itself.",
      ],
      image: {
        src: "/home/opportunity-independent-hairdresser.jpg",
        alt: "An independent hairdresser cutting a client's hair in a cosy, independent salon setting",
        width: 1333,
        height: 2000,
      },
    },
    {
      opportunityId: "example-spmu-lash-lift",
      metaLine: "Newly qualified practitioner · academy support available",
      // Placeholder "what happens" line. TODO: founder to confirm wording.
      whatToExpect: [
        "Session length: about 1 hour.",
        "A newly qualified practitioner, with academy support available if needed.",
        "What happens: a patch test, then the lift and tint applied and timed in stages.",
      ],
      image: {
        src: "/home/opportunity-lash-lift.jpg",
        alt: "A practitioner performing a lash lift and tint",
        width: 1120,
        height: 1400,
      },
    },
    {
      opportunityId: "example-massage-wood-therapy",
      metaLine: "Massage therapy student · tutor present",
      // Placeholder "what happens" line. TODO: founder to confirm wording.
      whatToExpect: [
        "Session length: about 1 hour.",
        "A qualified massage tutor supervises throughout.",
        "What happens: a consultation, then wood therapy massage applied to the treatment area in sections.",
      ],
      image: {
        src: "/home/opportunity-wood-therapy.jpg",
        alt: "A Chi Chi receiving a supervised wood therapy massage",
        width: 1717,
        height: 2576,
      },
    },
    {
      // Previously missing from this list entirely, the Aesthetics tile
      // had a matching exampleOpportunities entry all along, but with no
      // item here it always hit the empty state instead of showing it.
      opportunityId: "example-aesthetics-microneedling",
      metaLine: "Aesthetics practitioner in training · tutor present",
      // Placeholder "what happens" line. TODO: founder to confirm wording.
      whatToExpect: [
        "Session length: about 1 hour.",
        "A qualified aesthetics tutor supervises throughout.",
        "What happens: a consultation and patch test, then microneedling applied in sections.",
      ],
      image: {
        src: "/home/opportunity-microneedling.jpg",
        alt: "A Chi Chi receiving a supervised microneedling treatment",
        width: 1200,
        height: 1800,
      },
    },
  ],
};

// "Meet the Chi Chis" dictionary-style section. Kept aspirational and
// inclusive rather than clinical: the definition describes a role (someone
// who models treatments), not an appearance, age or look, consistent with
// the site-wide rule that joining never implies any particular appearance.
// No middle dot in `word`: it clashed visually with the dots on the two
// "i"s at the large display size this renders at.
export const chiChiDictionary = {
  eyebrow: "Meet the Chi Chis",
  dictionaryLabel: "The LOTACHI dictionary",
  word: "Chi Chi",
  ipa: "/ˈtʃiː tʃiː/",
  partOfSpeech: "noun",
  pluralNote: "plural Chi Chis",
  // Founder's wording (19 Dec), written for someone who has never heard of
  // treatment modelling.
  definitions: [
    "A member of the LOTACHI community who accesses beauty opportunities by becoming a treatment model for beauty professionals, educators or brands.",
  ],
  // Dictionary-style usage notes: the two things a first-time visitor
  // assumes about the word "model".
  usageNotes: [
    { label: "Not a fashion model", body: "No modelling experience or particular look needed. A treatment model is the person who receives the treatment." },
    { label: "Photos vary", body: "Some opportunities involve photos or video, many don't. You're told before you agree, and media consent is separate from treatment consent." },
  ],
  quote: "Ask a Chi Chi. She'll know who's doing the treatment, and who's checking it.",
  // The dictionary has just defined "Chi Chi", so it can use the community CTA.
  cta: { label: ctas.chiChiCommunity.label, href: ctas.chiChiCommunity.href },
  // Four equal-size 3:4 portraits, diverse in age and look, every second
  // one offset down on tablet/desktop (see ChiChiDictionary.tsx), 2x2 on
  // mobile.
  photos: [
    { src: "/home/chichi-portrait-studio-short-hair.jpg", alt: "A Chi Chi with short dark hair and red earrings, smiling" },
    { src: "/home/chichi-portrait-2.jpg", alt: "A Chi Chi with long silver hair, smiling warmly" },
    { src: "/home/chichi-portrait-studio-laughing.jpg", alt: "A Chi Chi in a rust turtleneck, laughing" },
    { src: "/home/chichi-portrait-4.jpg", alt: "A Chi Chi laughing joyfully" },
  ],
};

// The homepage's compact "How it works": three steps, a one-line Model
// Care Standard strip (no seal, no numerals, no principle list, the full
// standard lives at /standards), then two link blocks to the two other
// audiences (providers, brands).
export const howLotachiWorks = {
  heading: "How it works",
  // Status-tagged instead of numbered (founder brief, 19 Dec: no decorative
  // numbering), so the difference between now, pilot and planned is plain.
  steps: [
    { status: "now" as const, title: "Register as a model", body: "Tell us what you'd like to try and where you are." },
    { status: "pilot" as const, title: "Get matched", body: "In London and Essex, we match people to opportunities by hand." },
    { status: "planned" as const, title: "The LOTACHI marketplace", body: "In development: browse and book, with the price and supervision shown upfront." },
  ],
  link: { label: "See how it works", href: "/how-it-works" },
};

export const modelCareStrip = {
  // Pilot-scoped on purpose: no providers are live yet (founder decision,
  // 17 Dec: an existing, evolving written policy, not an accreditation).
  heading: "A written standard every pilot provider agrees to.",
  body: "Our own expectations, still evolving. Not an accreditation.",
  cta: { label: "Read the standard", href: "/standards" },
};

// Two colour-blocked conversion panels for the business audiences, replacing
// the old border-top text links (which read as footer navigation).
export const homepagePartnerLinks = {
  eyebrow: "For businesses",
  heading: "Need models? Building a brand?",
  providers: {
    tone: "cherry" as const,
    eyebrow: "For providers",
    heading: "Your next model starts here.",
    body: "For independent professionals, salons, clinics, academies and educators. No setup or subscription fees during the pilot.",
    cta: { label: ctas.londonPilot.label, href: ctas.londonPilot.href },
    secondary: { label: "Outside the UK? Register interest", href: ctas.international.href },
  },
  brands: {
    tone: "berry" as const,
    eyebrow: "For brands",
    heading: "Connect with the people who shape beauty.",
    body: "Models for professional education, practitioner networks and sponsored experiences. Early stage: no partnerships in place yet.",
    cta: { label: ctas.brand.label, href: ctas.brand.href },
    secondary: { label: "See the four areas", href: "/brands#partnership-areas" },
  },
};


// Closing CTA: email + button only, no city field and no body paragraph.
// Full treatment preferences stay on the dedicated /models form rather
// than being crammed in here.
export const closingCta = {
  // Registration first (the real early-access form at /models); the
  // mailing list sits underneath as a clearly separate, lighter ask.
  heading: "Join the movement. Become a Chi\u00a0Chi.",
  body: "Free to register, 18+, wherever you are. The more people register in an area, the more it helps us prioritise it, alongside provider availability and operational readiness.",
  cta: { label: ctas.chiChiCommunity.label, href: ctas.chiChiCommunity.href },
  mailingListLead: "Not ready yet? Get occasional updates by email.",
  emailLabel: "Email address for updates",
  emailPlaceholder: "you@example.com",
  mailingListLabel: "Get updates",
  photo: {
    src: "/home/audience-chi-chis.jpg",
    alt: "A Chi Chi smiling in a salon chair, hair clipped up for a styling session",
    width: 1600,
    height: 1200,
  },
};

export const beautyMeetsOpportunity = {
  heading: "For beauty explorers. For providers.",
  // "Chi Chi" isn't introduced until visitors already understand the role
  // (the hero already says "as a treatment model"), so this intro and both
  // card titles below describe the role in plain terms first, the
  // community name can still appear further down the page once it has a
  // clear meaning attached to it.
  subheading: "Want free or discounted treatments? Run training or clinical sessions? This is for you.",
  chiChis: {
    title: "Become a treatment model",
    body: "Discover more. Spend less.",
    cta: { label: "Join free", href: "/for-models" },
    image: {
      src: "/home/audience-chi-chis.jpg",
      alt: "A Chi Chi having her hair styled in a salon",
      width: 1200,
      height: 800,
    },
  },
  providers: {
    title: "Find models for your sessions",
    body: "Focus on your craft.",
    cta: { label: "Get started", href: "/providers" },
    image: {
      src: "/home/audience-providers.jpg",
      alt: "A beauty practitioner in professional working attire, holding treatment tools",
      width: 1200,
      height: 1801,
    },
  },
};

export const howItWorksTeaser = {
  heading: "Beauty discovery, made simple",
  steps: [
    { number: "1", title: "Discover", body: "Find opportunities matching your interests, location and availability." },
    { number: "2", title: "Book", body: "Book once you're happy with the details and meet the requirements." },
    { number: "3", title: "Experience", body: "Attend with clear pricing, expectations and supervision upfront." },
  ],
  // The full stage-labelled (Available now / Pilot / Planned) breakdown
  // lives at /how-it-works (src/content/howItWorksPage.ts) and is
  // deliberately not duplicated here: this is a simplified marketing teaser.
  moreLink: { label: "See the full picture", href: "/how-it-works" },
};

// Adapted from brandsPage.intro/pilot (src/content/brands.ts): framed as an
// invitation to a founding pilot, not an established service. No traction or
// partnership claims beyond what brandsPage itself already states.
export const brandsTeaser = {
  eyebrow: "Professional brand partnerships",
  heading: "Your expertise. Our model network.",
  body: "Inviting a small number of beauty brands and manufacturers to shape our first recruitment partnerships, early-stage, no live service yet.",
  cta: { label: "Explore partnerships", href: "/brands" },
};

// Replaces the old earlyAccess export. Buttons reuse hero.ctaModel /
// hero.ctaProvider rather than duplicating the same href/label pair.
export const finalCta = {
  headline: "Your next beauty opportunity starts here.",
  disclosure: "LOTACHI is registering models and not yet trading. Register from anywhere as we pilot in London and Essex.",
};
