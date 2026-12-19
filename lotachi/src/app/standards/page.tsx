import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { standardsPage } from "@/content/standards";
import { ctas } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { LinkButton } from "@/components/ui/Button";
import { PathwayPanels } from "@/components/ui/PathwayPanels";

export const metadata: Metadata = pageMetadata("/standards", standardsPage.metaTitle, standardsPage.metaDescription);

// Row-major grids only (never column-flow), so DOM order and visual order
// match.
const commitmentGrid: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
};

export default function StandardsPage() {
  const { moments } = standardsPage;
  const { fallsShort, status } = standardsPage;

  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={standardsPage.eyebrow}
          heading={standardsPage.heading}
          lead={standardsPage.intro}
          ctaLabel={ctas.chiChi.label}
          ctaHref={ctas.chiChi.href}
          secondaryLabel={ctas.londonPilot.label}
          secondaryHref={ctas.londonPilot.href}
          photo={{
            src: "/home/opportunity-independent-hairdresser.jpg",
            alt: "An independent hairdresser working with a client, representing the providers LOTACHI's standards apply to",
            width: 1600,
            height: 2400,
          }}
        />

        {/* The eight commitments, grouped by moment */}
        <Section ariaLabel="The eight commitments" spacing="compact">
          <div className="grid gap-3 lg:grid-cols-12 lg:gap-10">
            <h2 className="font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl lg:col-span-5">
              Eight commitments.
            </h2>
            <p className="max-w-[52ch] text-ink-600 lg:col-span-7 lg:self-end">{standardsPage.scope}</p>
          </div>
          <div className="mt-8 flex flex-col gap-10 sm:gap-12">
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
                  <p className="mt-1 text-sm text-ink-500">{moment.note}</p>
                </div>
                <ul className={`grid gap-8 lg:col-span-9 ${commitmentGrid[moment.commitments.length]}`}>
                  {moment.commitments.map((c) => (
                    <li key={c.heading} data-commitment className="border-l-2 border-accent pl-4">
                      <h4 className="font-serif text-2xl font-medium leading-snug text-ink-900">{c.heading}</h4>
                      <p className="mt-2 text-ink-600">{c.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* When something isn't right: concern reporting, colour-blocked so
            the route to raise a concern is the most visible thing after the
            commitments. Possible actions are "may" language only; there's
            no established escalation sequence. */}
        <section
          id={fallsShort.id}
          aria-labelledby="concerns-heading"
          className="scroll-mt-24 bg-blush-light"
        >
          <div className="mx-auto w-full max-w-content px-6 py-12 sm:px-8 sm:py-16">
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <h2
                  id="concerns-heading"
                  className="font-serif text-[2rem] font-medium leading-[1.05] tracking-tight text-ink-900 sm:text-[2.75rem]"
                >
                  {fallsShort.heading}
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="max-w-[52ch] text-ink-700">{fallsShort.body}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                  <LinkButton href={fallsShort.cta.href} variant="accent">
                    {fallsShort.cta.label}
                    <span aria-hidden="true" className="ml-2">
                      →
                    </span>
                  </LinkButton>
                  <p className="text-sm text-ink-700">{fallsShort.ctaNote}</p>
                </div>
              </div>
            </div>

            <ul className="mt-10 grid gap-x-8 gap-y-8 border-t border-ink-900/20 pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {fallsShort.blocks.map((block) => (
                <li key={block.heading}>
                  <h3 className="font-serif text-xl font-medium text-ink-900">{block.heading}</h3>
                  {"body" in block && block.body && <p className="mt-2 text-sm text-ink-700">{block.body}</p>}
                  {"intro" in block && block.intro && <p className="mt-2 text-sm text-ink-700">{block.intro}</p>}
                  {"items" in block && block.items && (
                    <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-sm text-ink-700 marker:text-accent">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-10 bg-ink-900 p-6 text-paper sm:p-8">
              <h3 className="font-serif text-xl font-medium sm:text-2xl">{fallsShort.emergency.heading}</h3>
              <p className="mt-1 text-ink-200">{fallsShort.emergency.body}</p>
              <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                {fallsShort.emergency.regions.map((region) => (
                  <div key={region.label} className="border-t border-paper/25 pt-3">
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-blush">{region.label}</dt>
                    <dd className="mt-1 text-sm text-paper">{region.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* A standard that grows with us: keeps the legal limits (D-29) */}
        <Section ariaLabel={status.heading} spacing="compact" className="bg-ink-900 text-paper">
          <div className="grid gap-6 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12">
            <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-paper sm:text-4xl lg:col-span-5 lg:text-[2.75rem]">
              {status.heading}
            </h2>
            <div className="lg:col-span-7">
              <p className="text-paper">{status.body}</p>
              <p className="mt-3 text-sm text-ink-200">{status.limits}</p>
              <LinkButton href={status.cta.href} variant="outline-inverse" className="mt-6">
                {status.cta.label}
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </LinkButton>
            </div>
          </div>
        </Section>

        {/* Closing: a colour-blocked panel for each audience */}
        <Section ariaLabel="Join LOTACHI" spacing="compact">
          <PathwayPanels
            pathways={[
              {
                tone: "berry",
                eyebrow: "For Chi Chis",
                heading: "Beauty, within reach.",
                body: "Free and discounted beauty, from providers who agree to this standard.",
                cta: ctas.chiChi,
                note: ctas.chiChi.note,
                photo: { src: "/home/audience-chi-chis.jpg", alt: "A Chi Chi smiling in a salon chair, hair clipped up for a styling session" },
              },
              {
                tone: "cherry",
                eyebrow: "For providers",
                heading: "Your next model starts here.",
                body: "Agree to the standard and apply for the London and Essex pilot.",
                cta: ctas.londonPilot,
                secondary: { label: ctas.international.label, href: ctas.international.href },
                note: "Provider interest welcomed worldwide.",
                photo: {
                  src: "/for-providers/who-independent.jpg",
                  alt: "A makeup artist smiling at work",
                },
              },
            ]}
          />
        </Section>
      </main>
      <Footer />
    </>
  );
}
