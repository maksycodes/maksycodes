import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { usPage } from "@/content/us";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { PathwayPanels } from "@/components/ui/PathwayPanels";

export const metadata: Metadata = pageMetadata("/us", usPage.metaTitle, usPage.metaDescription);

export default function UsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="LOTACHI in the United States" containerClassName="pt-4 sm:pt-6" spacing="compact">
          <div className="max-w-3xl">
            <Eyebrow>{usPage.eyebrow}</Eyebrow>
            <h1
              className="mt-3 font-serif font-medium leading-[1.04] tracking-tight text-ink-900"
              style={{ fontSize: "clamp(2.25rem, 5.5vw, 4rem)" }}
            >
              {usPage.heading}
            </h1>
            <p className="mt-5 max-w-[60ch] text-ink-600">{usPage.intro}</p>
          </div>
        </Section>

        <Section ariaLabel="Register your interest" spacing="compact" className="pt-0 sm:pt-0">
          <PathwayPanels
            pathways={[
              {
                tone: "berry",
                eyebrow: "Chi Chis in the US",
                heading: usPage.consumer.heading,
                body: usPage.consumer.body,
                cta: usPage.consumer.cta,
                note: "Free to join. Nothing is live in the US yet.",
              },
              {
                tone: "cherry",
                eyebrow: "US providers",
                heading: usPage.business.heading,
                body: usPage.business.body,
                cta: usPage.business.cta,
                note: "No US pilot places, pricing or launch dates yet.",
              },
            ]}
          />
        </Section>

        <Section ariaLabel="Where this stands" spacing="compact" className="border-t border-ink-100">
          <div className="mx-auto max-w-2xl">
            <Eyebrow>{usPage.discovery.eyebrow}</Eyebrow>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-900">
              {usPage.discovery.heading}
            </h2>
            <div className="mt-4 flex flex-col gap-4 text-ink-600">
              {usPage.discovery.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 border-t border-rule pt-4 text-sm text-ink-500">{usPage.disclaimer}</p>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
