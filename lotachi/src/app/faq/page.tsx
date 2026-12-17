import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { faqPage } from "@/content/faq";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { GroupedFAQ } from "@/components/ui/GroupedFAQ";
import { ClosingBand } from "@/components/ui/ClosingBand";

export const metadata: Metadata = pageMetadata("/faq", faqPage.metaTitle, faqPage.metaDescription);

export default function FAQPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Frequently asked questions" containerClassName="pt-10 sm:pt-14">
          <Eyebrow>{faqPage.eyebrow}</Eyebrow>
          <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
            {faqPage.heading}
          </h1>

          <div className="mt-12">
            <GroupedFAQ
              groups={[
                { label: faqPage.modelsHeading, items: faqPage.models },
                { label: faqPage.providersHeading, items: faqPage.providers },
              ]}
            />
          </div>
        </Section>

        <ClosingBand
          heading="Free to join, from anywhere."
          body="Leave your email and we'll let you know when early access opens near you. This is just our mailing list, not the model or provider sign-up — nothing else is needed yet."
          emailSource="faq_closing_band"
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
