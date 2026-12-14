import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { usPage } from "@/content/us";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = pageMetadata("/us", usPage.metaTitle, usPage.metaDescription);

export default function UsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="LOTACHI in the United States" containerClassName="py-14 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="accent">{usPage.eyebrow}</Badge>
            <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
              {usPage.heading}
            </h1>
            <p className="mt-5 text-ink-600">{usPage.intro}</p>
          </div>
        </Section>

        <Section ariaLabel="Register your interest" className="border-t border-ink-100 bg-paper-muted">
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-ink-100 bg-white p-7 shadow-sm">
              <h2 className="font-serif text-xl font-semibold text-ink-900">{usPage.consumer.heading}</h2>
              <p className="mt-3 text-sm text-ink-600">{usPage.consumer.body}</p>
              <LinkButton href={usPage.consumer.cta.href} variant="primary" className="mt-6">
                {usPage.consumer.cta.label}
              </LinkButton>
            </div>
            <div className="rounded-2xl border border-ink-100 bg-white p-7 shadow-sm">
              <h2 className="font-serif text-xl font-semibold text-ink-900">{usPage.business.heading}</h2>
              <p className="mt-3 text-sm text-ink-600">{usPage.business.body}</p>
              <LinkButton href={usPage.business.cta.href} variant="outline" className="mt-6">
                {usPage.business.cta.label}
              </LinkButton>
            </div>
          </div>
        </Section>

        <Section ariaLabel="Where this stands" className="border-t border-ink-100">
          <div className="mx-auto max-w-2xl">
            <Eyebrow>{usPage.discovery.eyebrow}</Eyebrow>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-ink-900">
              {usPage.discovery.heading}
            </h2>
            <div className="mt-4 flex flex-col gap-4 text-ink-600">
              {usPage.discovery.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 text-xs text-ink-400">{usPage.disclaimer}</p>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
