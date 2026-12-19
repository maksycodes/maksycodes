import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { howItWorksPage } from "@/content/howItWorksPage";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { StatusTag } from "@/components/ui/StatusTag";
import { OpportunityTypes } from "@/components/OpportunityTypes";
import { HowItWorksStages } from "@/components/HowItWorksStages";
import { ClosingCta } from "@/components/home/ClosingCta";
import { nav } from "@/content/global";

export const metadata: Metadata = pageMetadata(
  "/how-it-works",
  howItWorksPage.metaTitle,
  howItWorksPage.metaDescription,
);

export default function HowItWorksPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={howItWorksPage.eyebrow}
          heading={howItWorksPage.heading}
          lead={howItWorksPage.intro}
          ctaLabel={nav.ctaJoin.label}
          ctaHref={nav.ctaJoin.href}
          photo={{
            src: "/how-it-works/hero.jpg",
            alt: "A close-up of a Chi Chi with freckles and a septum piercing, looking thoughtfully to one side in warm light",
            width: 1603,
            height: 2000,
          }}
        />

        <Section ariaLabel="How we describe progress" spacing="compact">
          <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
            {howItWorksPage.stageLegend.map((item) => (
              <div key={item.status} className="flex items-start gap-2">
                <StatusTag status={item.status} />
                <p className="text-sm text-ink-600">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-ink-400">{howItWorksPage.statusLegend.disclosure}</p>
        </Section>

        <Section ariaLabel="The five stages" spacing="compact" className="border-t border-ink-100">
          <HowItWorksStages stages={howItWorksPage.stages} note={howItWorksPage.note} />
        </Section>

        {/* Moved from the homepage (19 Dec): the four kinds of opportunity
            and the full photo and video explanation. Replaces the decorative
            photo break, which would have repeated one of these photos. */}
        <OpportunityTypes />

        <Section ariaLabel="What's next" spacing="compact" className="border-t border-ink-100">
          <div className="flex items-center gap-3">
            <Eyebrow>{howItWorksPage.whatsNext.label}</Eyebrow>
            <StatusTag status="planned" />
          </div>
          <p className="mt-3 max-w-2xl text-ink-600">{howItWorksPage.whatsNext.intro}</p>

          <ul className="mt-6 grid gap-x-10 border-t-2 border-ink-900 sm:grid-cols-2 lg:grid-cols-3">
            {howItWorksPage.whatsNext.items.map((item) => (
              <li key={item.heading} className="border-b border-rule py-5">
                <h3 className="font-serif text-xl font-medium text-ink-900">{item.heading}</h3>
                <p className="mt-1 text-pretty text-sm text-ink-600">{item.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        <ClosingCta />
      </main>
      <Footer showNewsletter={false} />
    </>
  );
}
