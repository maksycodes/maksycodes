import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { forModelsPage } from "@/content/forModels";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { FactsStrip } from "@/components/ui/FactsStrip";
import { PhotoBreak } from "@/components/ui/PhotoBreak";
import { EditorialList } from "@/components/ui/EditorialList";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ClosingBand } from "@/components/ui/ClosingBand";

export const metadata: Metadata = pageMetadata("/for-models", forModelsPage.metaTitle, forModelsPage.metaDescription);

// The 6 questions most Chi Chis ask first, pulled from the full set in
// content/faq.ts by question text so there's one source of truth; the rest
// stay on /faq via the link below rather than being duplicated here.
const MINI_FAQ_QUESTIONS = [
  "Do I get paid?",
  "Who do I pay?",
  "Do I need to look a certain way?",
  "Will providers take photos or video of me during my opportunity?",
  "Are trainees supervised?",
  "What if I need to cancel?",
];

export default function ForModelsPage() {
  const miniFaqs = forModelsPage.faqs
    .filter((item) => MINI_FAQ_QUESTIONS.includes(item.question))
    .sort((a, b) => MINI_FAQ_QUESTIONS.indexOf(a.question) - MINI_FAQ_QUESTIONS.indexOf(b.question));

  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={forModelsPage.eyebrow}
          heading={
            <>
              {forModelsPage.headingBefore}
              <em className="italic text-accent">{forModelsPage.headingEmphasis}</em>
              {forModelsPage.headingAfter}
            </>
          }
          lead={forModelsPage.lead}
          ctaLabel={forModelsPage.cta.label}
          ctaHref={forModelsPage.cta.href}
          photo={{
            src: "/for-models/hero.jpg",
            alt: "A practitioner using a body-contouring device during a treatment session",
            width: 2000,
            height: 1334,
          }}
        />

        <Section containerClassName="pt-10 sm:pt-14">
          <FactsStrip items={forModelsPage.facts} />
        </Section>

        <Section ariaLabel="Chi Chis of all ages and looks" containerClassName="py-10 sm:py-14">
          <PhotoBreak
            ariaLabel="Chi Chis of all ages and looks"
            images={[
              // Founder requests (D-29): all three on dark backgrounds and smiling.
              // The light salon portrait (chichi-portrait-1) and then the blonde
              // portrait (chichi-portrait-3) were replaced at the founder's request;
              // the founder chose the hijab portrait (option C) for the middle.
              { src: "/home/chichi-portrait-2.jpg", alt: "A Chi Chi with long silver hair, smiling warmly" },
              { src: "/home/chichi-portrait-studio-hijab.jpg", alt: "A Chi Chi in a dark hijab, smiling" },
              { src: "/home/chichi-portrait-4.jpg", alt: "A Chi Chi laughing joyfully" },
            ]}
          />
        </Section>

        <Section ariaLabel="What to know" className="border-t border-ink-100">
          <Eyebrow>What to know</Eyebrow>
          <div className="mt-6">
            <EditorialList items={forModelsPage.sections} columns={2} />
          </div>
        </Section>

        <Section ariaLabel="Model FAQs" className="border-t border-ink-100 bg-paper-muted">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
            Questions Chi Chis ask
          </h2>
          <div className="mt-10 max-w-3xl">
            <FAQAccordion items={miniFaqs} />
            <a href="/faq" className="group mt-6 inline-flex items-center text-sm font-medium text-ink-900">
              See all questions
              <span
                aria-hidden="true"
                className="ml-1.5 text-accent transition-transform group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
              >
                →
              </span>
            </a>
          </div>
        </Section>

        <ClosingBand
          heading="Free to join, from anywhere."
          body="Leave your email and we'll let you know when early access opens near you. This is just our mailing list, not the model or provider sign-up — nothing else is needed yet."
          emailSource="for_models_closing_band"
          photo={{
            src: "/home/audience-chi-chis.jpg",
            alt: "A Chi Chi smiling in a salon chair, hair clipped up for a styling session",
            width: 1600,
            height: 1200,
          }}
        />
      </main>
      <Footer />
    </>
  );
}
