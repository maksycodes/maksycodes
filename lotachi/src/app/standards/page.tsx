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

        {/* 2. When something isn't right: concern reporting. Possible actions
            are "may" language only; no established escalation sequence. */}
        <Section ariaLabel={fallsShort.heading} spacing="compact" className="pt-0 sm:pt-0">
          <div className="grid gap-6 border-t-2 border-ink-900 pt-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-[2rem] font-medium leading-[1.05] tracking-tight text-ink-900 sm:text-[2.75rem]">
                {fallsShort.heading}
              </h2>
              <p className="mt-4 max-w-[46ch] text-ink-600">{fallsShort.body}</p>
              <LinkButton href={fallsShort.cta.href} variant="primary" className="mt-6">
                {fallsShort.cta.label}
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </LinkButton>
            </div>
            <div className="lg:col-span-7">
              <div className="bg-paper-muted px-6 py-6 sm:px-8 sm:py-8">
                <h3 className="font-serif text-xl font-medium text-ink-900">{fallsShort.howHeading}</h3>
                <ul className="mt-3 flex flex-col gap-2 text-ink-600">
                  {fallsShort.how.map((item) => (
                    <li key={item} className="grid grid-cols-[1rem_1fr] gap-x-2">
                      <span aria-hidden="true" className="text-accent">
                        ·
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-rule pt-5 text-ink-600">{fallsShort.actionsIntro}</p>
                <ul className="mt-3 flex flex-col gap-2 text-ink-600">
                  {fallsShort.actions.map((item) => (
                    <li key={item} className="grid grid-cols-[1rem_1fr] gap-x-2">
                      <span aria-hidden="true" className="text-accent">
                        ·
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-6 border-l-2 border-accent pl-4 text-sm text-ink-600">{fallsShort.clinicalNote}</p>
            </div>
          </div>
        </Section>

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
                body: "Discover free and discounted beauty opportunities from providers who agree to this standard. Become a founding Chi Chi.",
                cta: ctas.chiChi,
                note: ctas.chiChi.note,
                photo: { src: "/home/audience-chi-chis.jpg", alt: "A Chi Chi smiling in a salon chair, hair clipped up for a styling session" },
              },
              {
                tone: "cherry",
                eyebrow: "For providers",
                heading: "Your next model starts here.",
                body: "Agree to the standard and apply for the London founding-provider pilot. Spend less time searching and more time doing what you do best.",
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
