import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { brandsPage } from "@/content/brands";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { EditorialList } from "@/components/ui/EditorialList";
import { PhotoBreak } from "@/components/ui/PhotoBreak";
import { FeatureBand } from "@/components/ui/FeatureBand";
import { BrandForm } from "@/components/forms/BrandForm";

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

        <Section ariaLabel="What we help with" spacing="compact">
          <EditorialList items={brandsPage.sections} columns={2} />
          <p className="mt-6 max-w-[60ch] font-serif text-xl italic text-ink-900">{brandsPage.builtAround.body}</p>
        </Section>

        <Section ariaLabel="Brand training in practice" spacing="compact" containerClassName="pt-0 sm:pt-0">
          <PhotoBreak
            ariaLabel="Brand training in practice"
            images={[
              { src: "/home/opportunity-biab.jpg", alt: "A nail technician applying BIAB gel polish to a client's nails" },
              { src: "/home/opportunity-balayage.jpg", alt: "A supervised balayage training session" },
              { src: "/home/opportunity-independent-hairdresser.jpg", alt: "An independent hairdresser working with a client" },
            ]}
          />
        </Section>

        <FeatureBand heading={brandsPage.pilot.heading} body={brandsPage.pilot.body} cta={brandsPage.pilot.cta} />

        {/* The partnership enquiry form, restored on the founder's
            instruction (17 Dec). Every "Discuss a partnership" link and
            /providers' "Explore a partnership" point here. It replaces the
            old closing band, which repeated the CTA and the hero photo. */}
        <Section ariaLabel={brandsPage.formHeading} spacing="compact">
          <div id="brand-form" className="grid scroll-mt-24 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <Eyebrow>For brands</Eyebrow>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
                {brandsPage.formHeading}
              </h2>
              <p className="mt-4 max-w-[40ch] text-ink-600">{brandsPage.formIntro}</p>
            </div>
            <div className="border-t-2 border-ink-900 bg-white p-6 sm:p-8 lg:col-span-8 lg:self-start">
              <BrandForm />
            </div>
          </div>
        </Section>

        <Section ariaLabel="What LOTACHI does not do" spacing="compact" className="border-t border-ink-100">
          <p className="max-w-2xl text-sm text-ink-500">{brandsPage.disclaimer}</p>
        </Section>
      </main>
      {/* One sign-up action per page (D-20): the enquiry form is it. */}
      <Footer showNewsletter={false} />
    </>
  );
}
