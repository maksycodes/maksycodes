import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { howItWorksPage } from "@/content/howItWorksPage";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { StatusTag } from "@/components/ui/StatusTag";
import { PhotoBreak } from "@/components/ui/PhotoBreak";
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

        <Section ariaLabel="Chi Chis and providers on LOTACHI" spacing="compact" className="border-t border-ink-100">
          <PhotoBreak
            ariaLabel="Chi Chis and providers on LOTACHI"
            images={[
              { src: "/home/chichi-portrait-1.jpg", alt: "A Chi Chi laughing during her salon appointment" },
              { src: "/for-providers/hero.jpg", alt: "A practitioner applying a brow treatment to a client in a professional studio" },
              { src: "/home/chichi-portrait-4.jpg", alt: "A Chi Chi laughing joyfully" },
            ]}
          />
        </Section>

        <Section ariaLabel="What's next" spacing="compact" className="border-t border-ink-100">
          <div className="flex items-center gap-3">
            <Eyebrow>{howItWorksPage.whatsNext.label}</Eyebrow>
            <StatusTag status="planned" />
          </div>
          <p className="mt-3 max-w-2xl text-ink-600">{howItWorksPage.whatsNext.intro}</p>

          <div className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {howItWorksPage.whatsNext.items.map((item) => (
              <div
                key={item.heading}
                className="border-t border-rule py-6 first:border-t-0 first:pt-0 sm:[&:nth-child(-n+2)]:border-t-0 sm:[&:nth-child(-n+2)]:pt-0 lg:[&:nth-child(-n+3)]:border-t-0 lg:[&:nth-child(-n+3)]:pt-0"
              >
                <h3 className="font-serif text-[1.375rem] font-medium text-ink-900">{item.heading}</h3>
                <p className="mt-1 text-sm text-ink-600">{item.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section ariaLabel="Who this is for" spacing="compact" className="border-t border-ink-100">
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-16">
            <div className="border-t border-ink-900 pt-4">
              <Link
                href={howItWorksPage.whoItsFor.forModels.href}
                className="group inline-flex items-center font-serif text-xl font-medium text-ink-900"
              >
                {howItWorksPage.whoItsFor.forModels.heading}
                <span
                  aria-hidden="true"
                  className="ml-1.5 text-accent transition-transform group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
                >
                  →
                </span>
              </Link>
              <div className="mt-4 divide-y divide-rule border-t border-rule">
                {howItWorksPage.whoItsFor.forModels.items.map((item) => (
                  <p key={item} className="py-3 text-sm text-ink-600">
                    {item}
                  </p>
                ))}
              </div>
              <p className="mt-4 text-sm text-ink-500">{howItWorksPage.whoItsFor.forModels.note}</p>
            </div>

            <div className="border-t border-ink-900 pt-4">
              <Link
                href={howItWorksPage.whoItsFor.forProviders.href}
                className="group inline-flex items-center font-serif text-xl font-medium text-ink-900"
              >
                {howItWorksPage.whoItsFor.forProviders.heading}
                <span
                  aria-hidden="true"
                  className="ml-1.5 text-accent transition-transform group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
                >
                  →
                </span>
              </Link>
              <div className="mt-4 divide-y divide-rule border-t border-rule">
                {howItWorksPage.whoItsFor.forProviders.items.map((item) => (
                  <p key={item} className="py-3 text-sm text-ink-600">
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <ClosingCta />
      </main>
      <Footer showNewsletter={false} />
    </>
  );
}
