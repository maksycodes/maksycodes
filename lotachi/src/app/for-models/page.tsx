import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { forModelsPage as page } from "@/content/forModels";
import { ctas } from "@/content/global";
import { treatmentCategories } from "@/content/taxonomy";
import { categoryExplorer } from "@/content/home";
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

// Tile photos are shared with the homepage explorer, so each category has one
// image site-wide.
const categoryImages = new Map(categoryExplorer.items.map((item) => [item.id, item.image]));

const serifHeading = "font-serif text-3xl font-medium tracking-tight sm:text-4xl";

export default function ForModelsPage() {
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
            <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {page.why.items.map((item) => (
                <li key={item.heading} className="border-t-2 border-ink-900 pt-4">
                  <h3 className="font-serif text-xl font-medium leading-snug text-ink-900">{item.heading}</h3>
                  <p className="mt-1.5 text-sm text-ink-700">{item.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <LinkButton href={page.ctaCommunity.href} variant="primary">
                {page.ctaCommunity.label}
              </LinkButton>
            </div>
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
          <ul className="mt-8 grid grid-cols-3 gap-x-3 gap-y-5 sm:gap-x-4 lg:gap-x-6">
            {treatmentCategories.map((category) => {
              const image = categoryImages.get(category.id);
              return (
                <li key={category.id}>
                  <Link
                    href={`/models?interest=${category.id}#join-form`}
                    className="group block focus-visible:outline-none"
                  >
                    <div className="relative aspect-square overflow-hidden rounded-[2px] bg-paper-muted ring-accent ring-offset-2 group-focus-visible:ring-2 sm:aspect-[4/3]">
                      {image && (
                        <Image
                          src={image.src}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 30vw, 33vw"
                          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                        />
                      )}
                    </div>
                    <h3 className="mt-2 font-serif text-sm font-medium leading-snug text-ink-900 group-hover:text-accent sm:mt-3 sm:text-xl">
                      {category.label}
                      <span aria-hidden="true" className="ml-1 hidden text-accent sm:inline">
                        →
                      </span>
                    </h3>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Section>

        {/* The consumer journey, with what's live now kept apart from the
            manual pilot and what's only planned. */}
        <Section id="journey" ariaLabel="How it works" spacing="compact" className="scroll-mt-20 bg-paper-muted">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className={`${serifHeading} text-ink-900`}>{page.journey.heading}</h2>
            <Link href={page.journey.link.href} className="group inline-flex min-h-[44px] items-center text-sm font-medium text-ink-900">
              {page.journey.link.label}
              <span aria-hidden="true" className="ml-1.5 inline-block text-accent transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
          <ol className="mt-8 grid border-t-2 border-ink-900 sm:grid-cols-2 lg:grid-cols-5">
            {page.journey.steps.map((step) => (
              <li
                key={step.heading}
                className="border-b border-rule py-5 sm:pr-6 lg:border-b-0 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0"
              >
                <StatusTag status={step.status} />
                <h3 className="mt-3 font-serif text-lg font-medium leading-snug text-ink-900">{step.heading}</h3>
                <p className="mt-1.5 text-sm text-ink-600">{step.body}</p>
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
            </div>
            <div className="border-b border-ink-700 lg:self-center">
              <Expandable tone="dark" group="care" summary={care.disclosure.summary}>
                <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-blush">
                  {care.disclosure.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-3 text-paper">{care.disclosure.note}</p>
              </Expandable>
              <Expandable tone="dark" group="care" summary={care.responsibilities.summary}>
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
              <Link href="/faq" className="group mt-2 inline-flex min-h-[44px] items-center text-sm font-medium text-ink-900">
                See all questions
                <span aria-hidden="true" className="ml-1.5 text-accent transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
            <FAQAccordion items={page.faqs} />
          </div>
        </Section>

        {/* Closes on the real early-access registration form, not the mailing list. */}
        <ClosingBand
          heading={page.closing.heading}
          body={page.closing.body}
          cta={page.ctaCommunity}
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
