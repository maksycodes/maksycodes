export const aboutPage = {
  metaTitle: "Our Story",
  metaDescription: "Why Amaka Ananti founded LOTACHI, in her own words.",
  eyebrow: "Our story",
  // The one emphasised word in the hero heading, per the site's heading
  // type system (see Hero.tsx / home.ts headlineLines + headlineEmphasisIndex).
  headingLines: ["Beauty should be more", "accessible."],
  headingEmphasisIndex: 1,
  byline: "By Amaka Ananti, Founder of LOTACHI",
  photo: {
    src: "/about/founder-stage.jpg",
    alt: "Amaka Ananti, founder of LOTACHI, speaking on a panel on stage",
    width: 1080,
    height: 720,
  },
  intro: ["I've loved beauty for as long as I can remember — from makeup tutorials on YouTube to becoming a professional makeup artist, always a source of creativity and joy."],
  // Rendered as a larger, accent-coloured pull quote between the two
  // paragraphs above and below it — matching the editorial art direction.
  introPullQuote: "But my relationship with my own skin was much more complicated.",
  introContinued: [
    "I'd struggled with acne and post-inflammatory hyperpigmentation since my teenage years. Both of my parents had acne well into adulthood, so I'd accepted that clear skin might never be mine.",
  ],
  rediscovering: {
    heading: "Rediscovering myself",
    photo: {
      src: "/about/rediscovering.jpg",
      alt: "Amaka today, wearing a no-foundation makeup routine.",
      caption: "A no-foundation makeup routine, today.",
      width: 687,
      height: 900,
    },
    bodyBefore: ["I remember working for a makeup brand when my manager introduced me to one of our lightweight foundations."],
    // A short remembered exchange, set apart as a quote block.
    quote: ["“I can't wear that sort of foundation,” I told her.", "“Of course you can,” she replied."],
    bodyAfter: [
      "But I knew why I couldn't. I'd convinced myself full-coverage foundation was my only option.",
      "I remember hearing other women talk about getting ready with just concealer and lip gloss, and sometimes felt a little bitter — not because I didn't want that for them, but because I never believed it was possible for me too.",
      "Today, there are days I don't wear foundation at all — just concealer, lip gloss and lightly filled-in brows. It sounds small, but after years of believing it wasn't an option, it means a lot.",
      "That feeling — that something inaccessible might actually be within reach — is a big part of why I'm building LOTACHI.",
    ],
  },
  treatmentStory: {
    heading: "The treatment that started it all",
    body: [
      "When my friend Kara recommended a chemical peel, I saved up and gave it a try. I was over the moon with the results — for the first time in a long time, I felt hopeful about my skin.",
      "But paying full price for professional treatments regularly wasn't affordable for me, so I began looking for more accessible alternatives — a search that would eventually lead to LOTACHI.",
    ],
    video: {
      url: "https://www.tiktok.com/@amakalabs/video/7367149339409403169",
      embedSrc: "https://www.tiktok.com/player/v1/7367149339409403169?embed_from=oembed&description=1&autoplay=0&muted=1",
      width: 325,
      height: 578,
      caption: "From my personal archives, documenting my first chemical peel, before LOTACHI existed.",
    },
    disclaimer: "One person's experience, not a guarantee or claim about any treatment's results.",
  },
  skinJourney: {
    heading: "The journey, in photos",
    intro:
      "These are real photos from my own camera roll — not retouched, not taken for a photoshoot. If LOTACHI is going to make beauty more honest, that has to start with my own skin.",
    disclaimer:
      "My own skin, before and after two early chemical peels, through to today. One person's experience, not a claim about what any single treatment can do.",
    photos: [
      {
        src: "/about/skin-journey-1.jpg",
        alt: "Amaka on the London Underground, without makeup, immediately before her first ever chemical peel and skin treatment.",
        caption: "Immediately before my first ever chemical peel and skin treatment.",
        width: 675,
        height: 900,
      },
      {
        src: "/about/skin-journey-2.jpg",
        alt: "Amaka at a beauty treatment clinic, before her second chemical peel appointment.",
        caption: "Before my second appointment and second chemical peel.",
        width: 675,
        height: 900,
      },
      {
        src: "/about/skin-journey-3.jpg",
        alt: "Amaka's skin peeling after her first chemical peel.",
        caption: "The peeling I experienced after my first chemical peel.",
        width: 675,
        height: 900,
      },
      {
        src: "/about/skin-journey-4.jpg",
        alt: "Amaka's skin after her first two chemical peels.",
        caption: "My skin after my first two chemical peels.",
        width: 675,
        height: 900,
      },
      {
        src: "/about/skin-journey-5.jpg",
        alt: "Amaka laughing today, make-up free, with clearer skin.",
        caption: "Where I am today.",
        width: 675,
        height: 900,
      },
    ],
  },
  // "How LOTACHI began": three short chapters, set as one editorial section
  // with a three-column layout at desktop rather than three separate bands.
  chapters: {
    ariaLabel: "How LOTACHI began",
    discovering: {
      heading: "Discovering another way",
      body: [
        "I was fortunate enough to receive some complimentary aesthetic treatments in exchange for creating content. I was grateful, but I knew it wasn't a solution available to everyone.",
        "Then I discovered beauty and aesthetics training academies: places offering free or discounted treatments while supporting students in practical training, many of them already experienced professionals building new skills.",
        "I loved the concept — an opportunity for both sides to benefit. But I was nervous too, with questions about supervision, qualifications, pricing and aftercare. And finding these opportunities wasn't easy — scattered across Instagram pages, WhatsApp groups, mailing lists and individual websites, with no single place to look.",
      ],
    },
    purpose: {
      heading: "Turning experience into purpose",
      body: [
        "I spent the following year exploring the industry: attending sessions, speaking with professionals, learning how different providers worked. I had wonderful treatments and met talented people, but also found unclear pricing, booking difficulties and uncertainty about what to expect.",
        "I began to see an opportunity to create something better — not just for people like me, but for the professionals and educators who depend on finding the right people to train with. As a software engineer, I started thinking about how technology could bring these two communities together.",
      ],
      // Set apart as a short, accent-coloured pull quote closing the chapter.
      closingLine: "And so, LOTACHI was born.",
    },
    moreThan: {
      heading: "More than discounted beauty",
      body: [
        "LOTACHI is being built to make beauty opportunities easier to discover and more transparent. I want people to spend less time searching across platforms and more time finding experiences that suit their interests and budget — and providers to spend less time searching for the right people, and more time doing what they do best.",
        "I want everyone taking part to know exactly what to expect, with transparency and respect at the centre. That's also why we wrote the LOTACHI Model Care Standard.",
      ],
      standardCta: { label: "Read the Model Care Standard", href: "/standards" },
    },
  },
  vision: {
    eyebrow: "Our vision",
    heading: "A more connected beauty industry.",
    body: [
      "Our ambition is to become the trusted connection between people seeking beauty opportunities and the professionals, educators and brands that create them.",
      "Starting with hair, beauty and aesthetics, we envision an industry where discovering opportunities, finding the right people and coordinating practical training is simpler for everyone.",
      "Over time, LOTACHI aims to develop the technology, partnerships and infrastructure to support this ecosystem, with the potential to extend into other areas of practical training.",
    ],
  },
  stage: {
    eyebrow: "Where we are today",
    heading: "Building it together.",
    body: [
      "We're building LOTACHI with the people it's designed to serve — through first-hand industry experience, conversations with training providers, and research into how recruitment works today.",
      "We've written our Model Care Standard and are now welcoming founding Chi Chis, providers and prospective brand partners from anywhere in the world, as we prepare for our initial pilot in and around London.",
      "LOTACHI is currently in early access. The marketplace is not yet live.",
    ],
  },
  closing: {
    body: "Beauty and self-care mean different things to different people. For me, it became part of reconnecting with myself — and my hope is that LOTACHI makes that a little easier for others too.",
    // The final clause is the one emphasised line, same heading type system
    // as the hero and the homepage's closing band.
    taglineLines: ["Discover model opportunities. Find your next one. ", "Save on beauty."],
    taglineEmphasisIndex: 1,
    welcome: "Welcome to LOTACHI.",
    signoff: "Amaka Ananti — Founder, LOTACHI",
  },
  cta: {
    model: { label: "Join free", href: "/models" },
    provider: { label: "Become a founding provider", href: "/providers" },
  },
};
