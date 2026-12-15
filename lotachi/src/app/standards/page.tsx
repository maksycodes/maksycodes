import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { standardsPage } from "@/content/standards";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = pageMetadata("/standards", standardsPage.metaTitle, standardsPage.metaDescription);

export default function StandardsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Our standards" watermark>
          <div className="grid gap-5 sm:grid-cols-2 sm:items-start">
            <div className="sm:col-span-2">
              <Eyebrow>{standardsPage.eyebrow}</Eyebrow>
              <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
                {standardsPage.heading}
              </h1>
            </div>
            <p className="max-w-[48ch] text-lg text-ink-600">{standardsPage.intro}</p>
            <p className="max-w-[50ch] border-t border-ink-100 pt-3 text-sm text-ink-500 sm:self-end">
              {standardsPage.introNote}
            </p>
          </div>

          <div className="mt-16">
            <Eyebrow>Eight commitments</Eyebrow>
            <ol className="mt-4 grid gap-x-8 border-t border-ink-900 sm:grid-cols-2 lg:grid-cols-4">
              {standardsPage.principles.map((principle, index) => (
                <li
                  key={principle.heading}
                  className="flex gap-3 border-b border-ink-100 py-6 lg:flex-col lg:gap-0 lg:border-b-0 lg:py-8"
                >
                  <span className="font-serif text-2xl italic text-accent-dark">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-serif text-lg font-medium text-ink-900">{principle.heading}</h2>
                    <p className="mt-2 max-w-[28ch] text-sm text-ink-600">{principle.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section ariaLabel="Where this stands today" className="border-t border-ink-100 bg-ink-900 text-paper">
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <Eyebrow variant="inverse">{standardsPage.status.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-serif text-2xl font-medium tracking-tight text-paper sm:text-3xl">
                {standardsPage.status.heading}
              </h2>
            </div>
            <div>
              <p className="max-w-[56ch] text-ink-200">{standardsPage.status.body}</p>
              <LinkButton href={standardsPage.status.cta.href} variant="inverse" className="mt-6">
                {standardsPage.status.cta.label}
              </LinkButton>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
