import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { faqPage } from "@/content/faq";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import Link from "next/link";

export const metadata: Metadata = pageMetadata("/faq", faqPage.metaTitle, faqPage.metaDescription);

export default function FAQPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Frequently asked questions" watermark>
          <h1 className="font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">{faqPage.heading}</h1>
          <p className="mt-4 max-w-[60ch] text-ink-600">
            {faqPage.intro}{" "}
            <Link href={faqPage.introCta.href} className="font-semibold text-accent-dark underline underline-offset-2">
              {faqPage.introCta.label}
            </Link>
          </p>

          <div className="mt-14 grid gap-14 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-2xl italic text-ink-900">{faqPage.modelsHeading}</h2>
              <div className="mt-6">
                <FAQAccordion groups={faqPage.modelGroups} />
              </div>
            </div>
            <div>
              <h2 className="font-serif text-2xl italic text-ink-900">{faqPage.providersHeading}</h2>
              <div className="mt-6">
                <FAQAccordion groups={faqPage.providerGroups} />
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
