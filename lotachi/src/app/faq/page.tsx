import { ctas } from "@/content/global";
import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { faqPage } from "@/content/faq";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { GroupedFAQ } from "@/components/ui/GroupedFAQ";
import { ClosingBand } from "@/components/ui/ClosingBand";
import { JsonLd } from "@/components/JsonLd";
import { faqStructuredData } from "@/lib/structuredData";

export const metadata: Metadata = pageMetadata("/faq", faqPage.metaTitle, faqPage.metaDescription);

export default function FAQPage() {
  return (
    <>
      <JsonLd data={faqStructuredData(faqPage.groups)} />
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Frequently asked questions" containerClassName="pt-10 sm:pt-14">
          <Eyebrow>{faqPage.eyebrow}</Eyebrow>
          <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
            {faqPage.heading}
          </h1>

          <p className="mt-3 text-ink-600">
            Can&rsquo;t find an answer?{" "}
            <Link href="/contact" className="font-medium text-accent underline underline-offset-4">
              Ask us on the Contact page
            </Link>
            .
          </p>

          <div className="mt-10">
            <GroupedFAQ groups={faqPage.groups} contentsLabel={faqPage.contentsLabel} />
          </div>
        </Section>

        <ClosingBand
          heading={"Join the movement. Become a Chi\u00a0Chi."}
          body="Free to register, 18+, wherever you are."
          cta={ctas.chiChiCommunity}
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
