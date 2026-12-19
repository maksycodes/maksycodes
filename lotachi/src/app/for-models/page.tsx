import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { forModelsPage as page } from "@/content/forModels";
import { ctas } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { PhotoBreak } from "@/components/ui/PhotoBreak";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ClosingBand } from "@/components/ui/ClosingBand";
import { StatusTag } from "@/components/ui/StatusTag";
import { Expandable } from "@/components/ui/Expandable";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = pageMetadata("/for-models", page.metaTitle, page.metaDescription);

// The questions most Chi Chis ask first. The rest stay on /faq, via the
// "See all questions" link, rather than being repeated here.
const MINI_FAQ_QUESTIONS = [
  "Do I get paid?",
  "Who do I pay?",
  "Will providers take photos or video of me during my opportunity?",
  "Are trainees supervised?",
];

const serifHeading = "font-serif text-3xl font-medium tracking-tight sm:text-4xl";

export default function ForModelsPage() {
  const miniFaqs = page.faqs
    .filter((item) => MINI_FAQ_QUESTIONS.includes(item.question))
    .sort((a, b) => MINI_FAQ_QUESTIONS.indexOf(a.question) - MINI_FAQ_QUESTIONS.indexOf(b.question));
  const { care } = page;

  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={page.hero.eyebrow}
          heading={
            <>
              {page.hero.headingBefore}
              <em className="italic text-accent">{page.hero.headingEmphasis}</em>
              {page.hero.headingAfter}
            </>
          }
          lead={page.hero.lead}
          ctaLabel={page.cta.label}
          ctaHref={page.cta.href}
          secondaryLabel={page.hero.secondaryLabel}
          secondaryHref={page.hero.secondaryHref}
          photoShape="landscape"
          photo={{ src: "/for-models/hero-chi-chis-laughing.jpg", alt: page.hero.photoAlt, width: 2000, height: 1334 }}
        />

        <div className="h-10 sm:h-14" aria-hidden="true" />

        {/* Why join LOTACHI: the community moment, so it takes the blush band. */}
        <section aria-labelledby="why-heading" className="bg-blush">
          <div className="mx-auto w-full max-w-content px-6 py-12 sm:px-8 sm:py-16">
            <h2 id="why-heading" className={`${serifHeading} text-ink-900`}>
              {page.why.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-ink-700">{page.why.intro}</p>
            <ol className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {page.why.items.map((item) => (
                <li key={item.heading} className="border-t border-ink-900/25 pt-4">
                  <span className="font-serif text-xl italic text-accent-dark">{item.number}</span>
                  <h3 className="mt-2 font-serif text-xl font-medium text-ink-900">{item.heading}</h3>
                  <p className="mt-1.5 text-sm text-ink-700">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Community statement beside the three portraits. */}
        <Section ariaLabel="Every Chi Chi is welcome" spacing="compact">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-12">
            <div>
              <h2 className={`${serifHeading} text-ink-900`}>
                {page.community.headingBefore}
                <em className="italic text-accent">{page.community.headingEmphasis}</em>
                {page.community.headingAfter}
              </h2>
              <p className="mt-4 max-w-[36ch] text-ink-600">{page.community.body}</p>
            </div>
            <div className="-mx-6 min-w-0 sm:mx-0">
              <PhotoBreak
                ariaLabel="Chi Chis"
                images={[
                  // Founder requests (D-29): all three on dark backgrounds and smiling.
                  // The founder chose the hijab portrait (option C) for the middle.
                  { src: "/home/chichi-portrait-2.jpg", alt: "A Chi Chi with long silver hair, smiling warmly" },
                  { src: "/home/chichi-portrait-studio-hijab.jpg", alt: "A Chi Chi in a dark hijab, smiling" },
                  { src: "/home/chichi-portrait-4.jpg", alt: "A Chi Chi laughing joyfully" },
                ]}
              />
            </div>
          </div>
        </Section>

        {/* Breadth of opportunity: examples only, never live listings. */}
        <Section ariaLabel="Opportunity categories" spacing="compact" className="border-t border-ink-100">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className={`${serifHeading} text-ink-900`}>{page.opportunities.heading}</h2>
            <p className="text-sm text-ink-500">{page.opportunities.note}</p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-3 lg:gap-x-6">
            {page.opportunities.categories.map((category) => (
              <li key={category.label}>
                <div className="relative aspect-square overflow-hidden sm:aspect-[4/3]">
                  <Image
                    src={category.image.src}
                    alt={category.image.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 50vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.04]"
                    style={{ objectPosition: category.image.position }}
                  />
                </div>
                <h3 className="mt-3 font-serif text-xl font-medium text-ink-900">{category.label}</h3>
              </li>
            ))}
          </ul>
        </Section>

        {/* The consumer journey, with what's live now kept apart from the
            manual pilot and what's only planned. */}
        <Section id="journey" ariaLabel="How it works" spacing="compact" className="scroll-mt-20 bg-paper-muted">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className={`${serifHeading} text-ink-900`}>{page.journey.heading}</h2>
            <Link href={page.journey.link.href} className="group text-sm font-medium text-ink-900">
              {page.journey.link.label}
              <span aria-hidden="true" className="ml-1.5 inline-block text-accent transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
          <ol className="mt-8 grid border-t-2 border-ink-900 sm:grid-cols-2 lg:grid-cols-5">
            {page.journey.steps.map((step, index) => (
              <li
                key={step.heading}
                className="border-b border-rule py-5 sm:pr-6 lg:border-b-0 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0"
              >
                <div className="flex items-center gap-3">
                  <span className="font-serif text-lg italic text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <StatusTag status={step.status} />
                </div>
                <h3 className="mt-3 font-serif text-lg font-medium leading-snug text-ink-900">{step.heading}</h3>
                {step.body && <p className="mt-1.5 text-sm text-ink-600">{step.body}</p>}
              </li>
            ))}
          </ol>
        </Section>

        {/* The Model Care Standard: a short promise up front, the detail behind two expandables. */}
        <section aria-labelledby="care-heading" className="bg-ink-900 text-paper">
          <div className="mx-auto grid w-full max-w-content gap-10 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <Eyebrow variant="inverse">{care.eyebrow}</Eyebrow>
              <h2 id="care-heading" className={`mt-3 ${serifHeading}`}>
                {care.headingBefore}
                <em className="italic text-blush">{care.headingEmphasis}</em>
                {care.headingAfter}
              </h2>
              <p className="mt-4 max-w-[42ch] text-ink-200">{care.intro}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <LinkButton href={care.primaryCta.href} variant="inverse">
                  {care.primaryCta.label}
                </LinkButton>
                <LinkButton href={ctas.concern.href} variant="outline-inverse">
                  {ctas.concern.label}
                </LinkButton>
              </div>
              <p className="mt-6 max-w-[48ch] text-sm text-paper">{care.yourPart}</p>
              <p className="mt-2 max-w-[48ch] text-sm text-ink-300">{care.medical}</p>
            </div>
            <div className="border-b border-ink-700 lg:self-start">
              <Expandable tone="dark" summary={care.disclosure.summary}>
                <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-blush">
                  {care.disclosure.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-3 text-paper">{care.disclosure.note}</p>
              </Expandable>
              <Expandable tone="dark" summary={care.responsibilities.summary}>
                <div className="grid gap-6 sm:grid-cols-2">
                  {[care.responsibilities.provider, care.responsibilities.lotachi].map((col) => (
                    <div key={col.heading}>
                      <h3 className="font-serif text-lg font-medium text-paper">{col.heading}</h3>
                      <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 marker:text-blush">
                        {col.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-paper">{care.responsibilities.note}</p>
              </Expandable>
            </div>
          </div>
        </section>

        <Section ariaLabel="Model FAQs" spacing="compact">
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-12">
            <div>
              <h2 className={`${serifHeading} text-ink-900`}>{page.faqHeading}</h2>
              <Link href="/faq" className="group mt-4 inline-flex items-center text-sm font-medium text-ink-900">
                See all questions
                <span aria-hidden="true" className="ml-1.5 text-accent transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
            <FAQAccordion items={miniFaqs} />
          </div>
        </Section>

        {/* Closes on the real early-access registration form, not the mailing list. */}
        <ClosingBand
          heading={page.closing.heading}
          body={page.closing.body}
          cta={page.cta}
          photo={{
            src: "/home/audience-chi-chis.jpg",
            alt: "A Chi Chi smiling in a salon chair, hair clipped up for a styling session",
            width: 1600,
            height: 1200,
          }}
        >
          <p className="mt-4 text-sm text-paper/85">{page.closing.note}</p>
        </ClosingBand>
      </main>
      <Footer />
    </>
  );
}
