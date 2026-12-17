import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { forProvidersPage } from "@/content/forProviders";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { EditorialList } from "@/components/ui/EditorialList";
import { StatusTag } from "@/components/ui/StatusTag";
import { PhotoBreak } from "@/components/ui/PhotoBreak";
import { FeatureBand } from "@/components/ui/FeatureBand";
import { PullQuote } from "@/components/ui/PullQuote";
import { ClosingBand } from "@/components/ui/ClosingBand";

export const metadata: Metadata = pageMetadata(
  "/for-providers",
  forProvidersPage.metaTitle,
  forProvidersPage.metaDescription,
);

export default function ForProvidersPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={forProvidersPage.eyebrow}
          heading={forProvidersPage.heading}
          lead={forProvidersPage.lead}
          ctaLabel={forProvidersPage.cta.label}
          ctaHref={forProvidersPage.cta.href}
          secondaryLabel={forProvidersPage.secondaryCta.label}
          secondaryHref={forProvidersPage.secondaryCta.href}
          photo={{
            src: "/for-providers/hero.jpg",
            alt: "A practitioner applying a brow treatment to a client in a professional studio",
            width: 1350,
            height: 900,
          }}
        />

        <Section ariaLabel="What to expect from the pilot" containerClassName="pt-10 sm:pt-14">
          <div className="space-y-10 sm:space-y-12">
            {forProvidersPage.groups.map((group) => (
              <div key={group.heading}>
                <div className="flex items-center gap-3">
                  <h2 className="font-serif text-xl font-medium text-ink-900">{group.heading}</h2>
                  <StatusTag status={group.status} />
                </div>
                <div className="mt-3">
                  <EditorialList items={group.items} columns={2} />
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section ariaLabel="Providers on LOTACHI" containerClassName="py-10 sm:py-14">
          <PhotoBreak
            ariaLabel="Providers on LOTACHI"
            images={[
              { src: "/for-providers/hero.jpg", alt: "A practitioner applying a brow treatment to a client in a professional studio" },
              { src: "/home/opportunity-microneedling.jpg", alt: "A supervised skin treatment session" },
              { src: "/home/opportunity-wood-therapy.jpg", alt: "A supervised wood therapy massage session" },
            ]}
          />
        </Section>

        <FeatureBand
          heading={forProvidersPage.pilot.heading}
          body={forProvidersPage.pilot.body}
          facts={forProvidersPage.pilot.figures}
          cta={forProvidersPage.pilot.cta}
        />

        <Section ariaLabel={forProvidersPage.vision.heading} className="border-t border-ink-100">
          <Eyebrow>{forProvidersPage.vision.eyebrow}</Eyebrow>
          <h2 className="mt-2 max-w-xl font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
            {forProvidersPage.vision.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-ink-600">{forProvidersPage.vision.intro}</p>

          <div className="mt-8 grid divide-y divide-rule border-y border-rule sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {forProvidersPage.vision.themes.map((theme) => (
              <div key={theme.heading} className="py-6 sm:px-6 sm:py-0 sm:first:pl-0 sm:last:pr-0">
                <StatusTag status="planned" />
                <h3 className="mt-3 font-serif text-lg font-medium text-ink-900">{theme.heading}</h3>
                <p className="mt-2 text-sm text-ink-600">{theme.body}</p>
                <ul className="mt-4 space-y-1">
                  {theme.tags.map((tag) => (
                    <li key={tag} className="text-sm text-ink-500">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section ariaLabel="Shaped by providers" className="border-t border-ink-100">
          <PullQuote>{forProvidersPage.pullQuote}</PullQuote>
        </Section>

        <ClosingBand
          heading="Apply for a pilot place"
          variant="cta"
          cta={{ label: forProvidersPage.cta.label, href: forProvidersPage.cta.href }}
          photo={{
            src: "/for-providers/hero.jpg",
            alt: "A practitioner applying a brow treatment to a client in a professional studio",
            width: 1350,
            height: 900,
          }}
        />
      </main>
      <Footer />
    </>
  );
}
