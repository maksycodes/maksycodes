import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { standardsPage } from "@/content/standards";
import { nav } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = pageMetadata("/standards", standardsPage.metaTitle, standardsPage.metaDescription);

// Number the commitments 01-08 across the moments, in reading order.
function numberedMoments() {
  let n = 0;
  return standardsPage.moments.map((moment) => ({
    ...moment,
    commitments: moment.commitments.map((c) => ({ ...c, number: String(++n).padStart(2, "0") })),
  }));
}

// Row-major grids only (never column-flow), so DOM order and visual order
// both run 01 -> 08.
const commitmentGrid: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
};

export default function StandardsPage() {
  const moments = numberedMoments();
  const { fallsShort, status, closingLinks } = standardsPage;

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

        {/* 1. The eight commitments, grouped by moment */}
        <Section ariaLabel="The eight commitments" spacing="compact">
          <h2 className="sr-only">The eight commitments</h2>
          <div className="flex flex-col gap-10 sm:gap-12">
            {moments.map((moment) => (
              <div
                key={moment.heading}
                data-moment-row
                className="grid gap-6 border-t-2 border-ink-900 pt-6 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-3">
                  <h3 className="font-serif text-[1.75rem] font-medium leading-tight text-ink-900 sm:text-[2rem]">
                    {moment.heading}
                  </h3>
                  <p className="mt-2 text-ink-600">{moment.note}</p>
                </div>
                <ol className={`grid gap-8 lg:col-span-9 ${commitmentGrid[moment.commitments.length]}`}>
                  {moment.commitments.map((c) => (
                    <li key={c.number} data-commitment={c.number}>
                      <span aria-hidden="true" className="block font-serif text-3xl italic leading-none text-accent">
                        {c.number}
                      </span>
                      <h4 className="mt-3 font-serif text-2xl font-medium leading-snug text-ink-900">
                        <span className="sr-only">{c.number}. </span>
                        {c.heading}
                      </h4>
                      <p className="mt-2 text-ink-600">{c.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Section>

        {/* 2. If a provider falls short: reporting and escalation, in order */}
        <Section ariaLabel={fallsShort.heading} spacing="compact" className="pt-0 sm:pt-0">
          <div className="grid gap-6 border-t border-rule pt-6 lg:grid-cols-12 lg:gap-10">
            <h2 className="font-serif text-[1.75rem] font-medium leading-tight text-ink-900 sm:text-[2rem] lg:col-span-3">
              {fallsShort.heading}
            </h2>
            <div className="max-w-2xl lg:col-span-9">
              <p className="text-ink-600">{fallsShort.body}</p>
              <ol className="mt-6 flex flex-col gap-5">
                {fallsShort.steps.map((step, index) => (
                  <li key={step.heading} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-t border-rule pt-4">
                    <span aria-hidden="true" className="font-serif text-2xl italic leading-none text-accent">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-ink-900">{step.heading}</h3>
                      <p className="mt-1 text-ink-600">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-l-2 border-accent pl-4 text-sm text-ink-600">{fallsShort.clinicalNote}</p>
              <Link
                href={fallsShort.link.href}
                className="group mt-4 inline-flex items-center text-sm font-medium text-ink-900 underline underline-offset-4"
              >
                {fallsShort.link.label}
                <span
                  aria-hidden="true"
                  className="ml-1.5 text-accent transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </Section>

        {/* Still a draft: a legal qualifier, so the wording stays unchanged */}
        <Section ariaLabel={status.heading} spacing="compact" className="bg-ink-900 text-paper">
          <div className="grid gap-6 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12">
            <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-paper sm:text-4xl lg:col-span-5 lg:text-[2.75rem]">
              {status.heading}
            </h2>
            <div className="lg:col-span-7">
              <p className="text-ink-200">{status.body}</p>
              <LinkButton href={status.cta.href} variant="inverse" className="mt-6">
                {status.cta.label}
              </LinkButton>
            </div>
          </div>
        </Section>

        {/* Closing: one link for each audience, matching the homepage blocks */}
        <Section ariaLabel="Join LOTACHI" spacing="compact">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
            {closingLinks.map((link) => (
              <a key={link.href} href={link.href} className="group block border-t border-ink-900 pt-4">
                <span className="inline-flex items-center font-serif text-xl font-medium text-ink-900">
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="ml-1.5 text-accent transition-transform group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
                  >
                    →
                  </span>
                </span>
                <p className="mt-1 text-sm text-ink-600">{link.body}</p>
              </a>
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
