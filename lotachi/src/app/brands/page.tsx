import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { brandsPage } from "@/content/brands";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { EditorialList } from "@/components/ui/EditorialList";
import { PhotoBreak } from "@/components/ui/PhotoBreak";
import { FeatureBand } from "@/components/ui/FeatureBand";
import { ClosingBand } from "@/components/ui/ClosingBand";

export const metadata: Metadata = pageMetadata("/brands", brandsPage.metaTitle, brandsPage.metaDescription);

export default function BrandsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={brandsPage.eyebrow}
          heading={brandsPage.heading}
          lead={brandsPage.intro}
          ctaLabel={brandsPage.pilot.cta.label}
          ctaHref={brandsPage.pilot.cta.href}
          photo={{
            src: "/brands/hero.jpg",
            alt: "A makeup artist demonstrating a lip-color application on a model during a product workshop",
            width: 1600,
            height: 1140,
          }}
        />

        <Section ariaLabel="What we help with" containerClassName="pt-10 sm:pt-14">
          <p className="max-w-[60ch] text-ink-600">{brandsPage.builtAround.body}</p>
          <div className="mt-8">
            <EditorialList items={brandsPage.sections} columns={2} />
          </div>
        </Section>

        <Section ariaLabel="Brand training in practice" containerClassName="py-10 sm:py-14">
          <PhotoBreak
            ariaLabel="Brand training in practice"
            images={[
              { src: "/brands/hero.jpg", alt: "A makeup artist demonstrating a lip-color application on a model during a product workshop" },
              { src: "/home/opportunity-balayage.jpg", alt: "A supervised balayage training session" },
              { src: "/home/opportunity-independent-hairdresser.jpg", alt: "An independent hairdresser working with a client" },
            ]}
          />
        </Section>

        <FeatureBand heading={brandsPage.pilot.heading} body={brandsPage.pilot.body} cta={brandsPage.pilot.cta} />

        <Section ariaLabel="What LOTACHI does not do" className="border-t border-ink-100">
          <p className="max-w-2xl text-sm text-ink-500">{brandsPage.disclaimer}</p>
        </Section>

        <ClosingBand
          heading="Discuss a partnership"
          variant="cta"
          cta={brandsPage.pilot.cta}
          photo={{
            src: "/brands/hero.jpg",
            alt: "A makeup artist demonstrating a lip-color application on a model during a product workshop",
            width: 1600,
            height: 1140,
          }}
        />
      </main>
      <Footer />
    </>
  );
}
