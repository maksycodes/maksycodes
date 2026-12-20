// /faq, regrouped to the founder's audit (19 Dec, item 11) into six groups.
// Answers are plain text (FAQAccordion renders strings), so destinations are
// named in words rather than linked. Content rules as everywhere: honest
// status, no fee hypotheses, 18+ by self-declaration, clinical judgement
// stays with the provider, photo consent is separate from treatment consent.
export type FaqItem = { question: string; answer: string };
export type FaqGroup = { id: string; label: string; items: FaqItem[] };

export const faqPage = {
  metaTitle: "FAQ: Model Opportunities, Providers, Brands & Safety",
  metaDescription:
    "Answers for Chi Chis, providers and brands about LOTACHI: pricing, safety and privacy, and where we operate. Piloting in London and Essex, open worldwide.",
  eyebrow: "FAQ",
  heading: "Questions we get asked",
  contentsLabel: "Jump to a topic",
  groups: [
    {
      id: "models",
      label: "Models and consumers",
      items: [
        {
          question: "What is LOTACHI?",
          answer:
            "A marketplace being built for free and discounted beauty model opportunities. You get a treatment free or discounted by being the treatment model for a beauty professional, academy, educator or brand. Model registration is open now; the marketplace itself is in development, so nothing can be booked through LOTACHI yet.",
        },
        {
          question: "What is a Chi Chi?",
          answer:
            "A member of the LOTACHI community who accesses beauty opportunities by becoming a treatment model for beauty professionals, educators or brands. You don't need to be a fashion or commercial model.",
        },
        {
          question: "What does a treatment model do?",
          answer:
            "You're the person who receives the treatment. You go along at the agreed time, answer the provider's consultation questions honestly, and follow their aftercare advice. Some opportunities also involve photos or video, but only with your separate agreement.",
        },
        {
          question: "Why are treatments free or discounted?",
          answer:
            "Because the provider needs a real person to work on: students practising for a qualification, professionals learning a new service, educators and brands running demonstrations, or professionals building a portfolio. You give your time, and the treatment is free or at a reduced model price.",
        },
        {
          question: "What is a model opportunity?",
          answer:
            "A session a provider runs for training, an assessment, a demonstration, portfolio work or to practise a new service. It's often free or discounted.",
        },
        {
          question: "Who performs the treatment?",
          answer:
            "It varies: a student or trainee, a newly qualified professional, an experienced professional adding a service or building a portfolio, or an educator running a demonstration. The provider should tell you which before you agree.",
        },
        {
          question: "What happens when I register?",
          answer:
            "You become part of LOTACHI's treatment model community and tell us what you'd like to try. In London and Essex, we'll match registered models with providers by hand once matching starts; elsewhere, your registration shows us where interest is growing. Registering doesn't book a treatment, guarantee an opportunity or give you access to a live marketplace. If you opt in, we'll also send updates on the marketplace and tell you when LOTACHI expands to your area.",
        },
        {
          question: "Can I choose what I'm interested in?",
          answer: "Yes. Pick your categories when you join, and we'll aim to send only relevant opportunities.",
        },
        {
          question: "Do I need modelling experience or a certain look?",
          answer:
            "No. You don't need any modelling experience, and if you're 18 or over, any look, skin tone or hair type is welcome. Some opportunities look for a specific hair or skin type (the provider decides that for their own opportunity), but there's no general requirement to join.",
        },
        {
          question: "What if I need to cancel?",
          answer: "Each provider sets their own cancellation policy. Check the details and let them know as early as you can.",
        },
      ],
    },
    {
      id: "providers",
      label: "Providers",
      items: [
        {
          question: "Who can join?",
          answer:
            "Anyone who needs models for training, assessment, demonstration, portfolio or new-service work: independent professionals, salons, clinics, spas, academies, colleges and educators. You don't need to own a salon, academy or company.",
        },
        {
          question: "We already have a model coordinator. Is LOTACHI for us?",
          answer:
            "Yes. LOTACHI complements your existing recruitment process, helping you reach additional models when you need them.",
        },
        {
          question: "Does LOTACHI replace our booking software?",
          answer: "No. Keep the booking system you already use; LOTACHI works alongside it.",
        },
        {
          question: "Can we use LOTACHI only for hard-to-fill or last-minute sessions?",
          answer: "Yes. Tell us on the sign-up form how often you need models at short notice.",
        },
        {
          question: "Can we set criteria, like hair or skin type?",
          answer: "Yes. You can say what a session needs, and LOTACHI will show it where relevant.",
        },
        {
          question: "How do photos, video and aftercare work?",
          answer:
            "You disclose what any photos or video are for and ask for that consent separately from the session. You provide your own written aftercare and contact details; LOTACHI doesn't write them for you.",
        },
      ],
    },
    {
      id: "brands",
      label: "Brands and manufacturers",
      items: [
        {
          question: "What can brands do with LOTACHI today?",
          answer:
            "Register interest. We're having early conversations about models for professional education, practitioner networks and sponsored experiences. No partnerships are in place yet, and registering doesn't commit either side.",
        },
        {
          question: "Who should get in touch?",
          answer:
            "Manufacturers, distributors, professional and consumer beauty brands, and education or training organisations.",
        },
        {
          question: "What is LOTACHI Audiences?",
          answer:
            "An idea we're exploring for the future, not something that exists. If built, it would be permission-based and offer aggregated reporting only: never individual records, and never clinical or health information for advertising.",
        },
      ],
    },
    {
      id: "international",
      label: "International and US",
      items: [
        {
          question: "Is LOTACHI only for people in London?",
          answer:
            "No. Our pilot is in and around London and Essex, where we expect the first matches. Registration is open worldwide, and areas with more registrations become stronger candidates for launch, alongside provider availability and operational readiness. It isn't a promise of a launch near you.",
        },
        {
          question: "Is LOTACHI launching in the US?",
          answer:
            "We're exploring the US. There's no confirmed city or date, and for now we're taking expressions of interest only. Pricing and operations aren't final, and any launch would follow a regulatory review.",
        },
        {
          question: "I'm a provider outside the UK. Can I sign up?",
          answer:
            "Yes, you can register interest. It helps us plan where to go next, but it doesn't guarantee a service in your area.",
        },
      ],
    },
    {
      id: "pricing",
      label: "Pricing and payments",
      items: [
        {
          question: "Is LOTACHI free to join?",
          answer: "Yes, for Chi Chis.",
        },
        {
          question: "Are all opportunities free?",
          answer:
            "No. Some are free; others are discounted or at a 'model price' set by the provider, because the session is part of training, a portfolio or a demonstration.",
        },
        {
          question: "Do I get paid to be a model?",
          answer: "No. You receive a service, often free or discounted. Always check what's on offer.",
        },
        {
          question: "Who do I pay?",
          answer:
            "During the pilot, if an opportunity has a price, you pay the provider directly. LOTACHI doesn't take payment for opportunities. This is a pilot arrangement and may change.",
        },
        {
          question: "What does it cost providers?",
          answer:
            // Founder decision E (17 Dec): neutral wording. Never publish a fee
            // hypothesis, and never claim LOTACHI will never take a commission.
            "There are no setup or subscription fees during the pilot. Any recruitment fee is agreed with you in writing before we start finding models. Pricing after the pilot hasn't been set. Pilot places are limited.",
        },
      ],
    },
    {
      id: "safety",
      label: "Safety, privacy and trust",
      items: [
        {
          question: "Is there an age limit?",
          answer: "Yes. LOTACHI is for adults 18+. You confirm your age when you join, and providers may ask for photo ID when you attend.",
        },
        {
          question: "Who decides if a treatment is suitable for me?",
          answer:
            "The provider, for their own opportunity. LOTACHI doesn't diagnose, judge suitability or treat, and doesn't infer suitability from appearance.",
        },
        {
          question: "Will I be photographed or filmed?",
          answer:
            "Only if a specific opportunity involves it. Requirements vary: some opportunities involve photos or video, many don't. The provider should tell you upfront and ask for that consent separately from treatment consent. You never need photos to join.",
        },
        {
          question: "What about previous treatments?",
          answer:
            "Tell the provider about recent treatments, medicines or skin conditions, even if they don't ask. They decide whether it's safe to go ahead. LOTACHI doesn't ask for your treatment history.",
        },
        {
          question: "What if something goes wrong after a treatment?",
          answer:
            "If you're hurt or unwell, get medical help first: call 999 or NHS 111 in the UK, or 911 in the US. Then tell the provider, who is responsible for aftercare. If you have a concern about a provider on LOTACHI, use 'Raise a concern' on our Contact page.",
        },
        {
          question: "Are providers verified?",
          answer:
            "Pilot providers agree in writing to our Model Care Standard. Their details are self-declared unless we say otherwise: we'll always be clear about what checks, if any, have been carried out.",
        },
        {
          question: "What will providers see about me?",
          answer: "Nothing yet: we haven't shared any model's details with providers. Once matching starts, providers will see only what's relevant to an opportunity you've shown interest in, and nothing goes to providers you haven't engaged with.",
        },
        {
          question: "How will you contact me?",
          answer: "By email, at the address you give when you join. You can unsubscribe from news at any time.",
        },
      ],
    },
  ] satisfies FaqGroup[],
};
