import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { standardsPage } from "@/content/standards";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = pageMetadata("/standards", standardsPage.metaTitle, standardsPage.metaDescription);

export default function StandardsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Our standards" watermark>
          <div className="max-w-2xl">
            <Badge tone="accent">{standardsPage.eyebrow}</Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
              {standardsPage.heading}
            </h1>
            <p className="mt-5 text-ink-600">{standardsPage.intro}</p>
          </div>

          <div className="mt-16 divide-y divide-rule border-t border-rule">
            {standardsPage.principles.map((principle, index) => (
              <div key={principle.heading} className="grid gap-2 py-7 sm:grid-cols-[4rem_1fr] sm:gap-8">
                <p className="font-serif text-4xl italic text-accent">{String(index + 1).padStart(2, "0")}</p>
                <div>
                  <h2 className="font-serif text-xl font-medium text-ink-900">{principle.heading}</h2>
                  <p className="mt-2 max-w-[60ch] text-ink-600">{principle.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section ariaLabel="Where this stands today" className="border-t border-ink-100 bg-ink-900 text-paper">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight">{standardsPage.status.heading}</h2>
            <p className="mt-3 text-ink-200">{standardsPage.status.body}</p>
            <LinkButton href={standardsPage.status.cta.href} variant="inverse" className="mt-6">
              {standardsPage.status.cta.label}
            </LinkButton>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
