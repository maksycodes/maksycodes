import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { standardsPage } from "@/content/standards";
import { nav } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { EditorialList } from "@/components/ui/EditorialList";
import { PhotoBreak } from "@/components/ui/PhotoBreak";
import { FeatureBand } from "@/components/ui/FeatureBand";
import { ClosingBand } from "@/components/ui/ClosingBand";

export const metadata: Metadata = pageMetadata("/standards", standardsPage.metaTitle, standardsPage.metaDescription);

export default function StandardsPage() {
  const items = standardsPage.principles.map((principle, index) => ({
    number: String(index + 1).padStart(2, "0"),
    heading: principle.heading,
    body: principle.body,
  }));

  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={standardsPage.eyebrow}
          heading={standardsPage.heading}
          lead={standardsPage.intro}
          ctaLabel={nav.ctaModel.label}
          ctaHref={nav.ctaModel.href}
          secondaryLabel={nav.ctaProvider.label}
          secondaryHref={nav.ctaProvider.href}
          photo={{
            src: "/home/opportunity-independent-hairdresser.jpg",
            alt: "An independent hairdresser working with a client, representing the providers LOTACHI's standards apply to",
            width: 1600,
            height: 2400,
          }}
        />

        <Section ariaLabel="The Model Care Standard" containerClassName="pt-10 sm:pt-14">
          <EditorialList items={items} columns={4} />
        </Section>

        <Section ariaLabel="Chi Chis on LOTACHI" containerClassName="py-10 sm:py-14">
          <PhotoBreak
            ariaLabel="Chi Chis on LOTACHI"
            images={[
              { src: "/home/chichi-portrait-1.jpg", alt: "A Chi Chi laughing during her salon appointment" },
              { src: "/home/opportunity-balayage.jpg", alt: "A supervised balayage training session" },
              { src: "/home/chichi-portrait-2.jpg", alt: "A Chi Chi with long silver hair, smiling warmly" },
            ]}
          />
        </Section>

        <FeatureBand
          heading={standardsPage.status.heading}
          body={standardsPage.status.body}
          cta={standardsPage.status.cta}
        />

        <ClosingBand
          heading="Free to join, from anywhere."
          body="Leave your email and we'll let you know when early access opens near you. This is just our mailing list, not the model or provider sign-up — nothing else is needed yet."
          emailSource="standards_closing_band"
          photo={{
            src: "/home/audience-chi-chis.jpg",
            alt: "A group of Chi Chis laughing together",
            width: 1600,
            height: 1200,
          }}
        />
      </main>
      <Footer />
    </>
  );
}
