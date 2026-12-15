import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { howItWorksPage } from "@/content/howItWorksPage";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { nav } from "@/content/global";

export const metadata: Metadata = pageMetadata(
  "/how-it-works",
  howItWorksPage.metaTitle,
  howItWorksPage.metaDescription,
);

// Small, understated icons for the three-way status legend, matching the
// line-icon style used elsewhere on the site (thin stroke, no fill).
const legendIcons: Record<string, ReactNode> = {
  available: (
    <>
      <circle cx="8" cy="8" r="6.8" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5.2 8.1 7.1 10 10.9 6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  pilot: (
    <path
      d="M6.8 2.5h2.4M7.3 2.5v3.9L4.6 11a1.3 1.3 0 0 0 1.1 2h4.6a1.3 1.3 0 0 0 1.1-2L8.7 6.4V2.5M5.6 9.5h4.8"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  future: (
    <>
      <circle cx="8" cy="8" r="6.8" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 4.8V8l2 1.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
};

const icons: Record<string, ReactNode> = {
  bell: (
    <path
      d="M9 2.5c-1.9 0-3.4 1.6-3.4 3.6v2.1c0 .5-.2.9-.5 1.3l-1 1.2c-.5.6-.1 1.5.7 1.5h8.4c.8 0 1.2-.9.7-1.5l-1-1.2a2 2 0 0 1-.5-1.3V6.1c0-2-1.5-3.6-3.4-3.6ZM7.3 14.5a1.7 1.7 0 0 0 3.4 0"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  pin: (
    <path
      d="M9 16s5-4.6 5-8.6A5 5 0 0 0 4 7.4C4 11.4 9 16 9 16Zm0-6.6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  bookmark: (
    <path
      d="M5 2.5h8a.5.5 0 0 1 .5.5v12.5l-4.5-3-4.5 3V3a.5.5 0 0 1 .5-.5Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  clock: (
    <path
      d="M9 5v4l2.6 1.6M15.5 9A6.5 6.5 0 1 1 2.5 9a6.5 6.5 0 0 1 13 0Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  heart: (
    <path
      d="M9 15.3S2.8 11.4 2.8 6.9a3.4 3.4 0 0 1 6.2-2 3.4 3.4 0 0 1 6.2 2c0 4.5-6.2 8.4-6.2 8.4Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  list: (
    <path
      d="M6.5 5h8M6.5 9h8M6.5 13h8M3 5h.01M3 9h.01M3 13h.01"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  calendar: (
    <path
      d="M3.5 4h11a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm0 3.5h12M6 2.3v2.4M12 2.3v2.4"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  clipboard: (
    <path
      d="M6.5 3.5h5a1 1 0 0 1 1 1V15a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1h5Zm0 0V3a1 1 0 0 1 1-1h0a1 1 0 0 1 1 1v.5M6.5 8.5h5M6.5 11.5h3.5"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  star: (
    <path
      d="M9 2.3l1.9 4 4.4.6-3.2 3.1.8 4.4L9 12.2l-3.9 2.2.8-4.4-3.2-3.1 4.4-.6Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
};

export default function HowItWorksPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="How it works" watermark>
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <Badge tone="accent">{howItWorksPage.eyebrow}</Badge>
              <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{howItWorksPage.heading}</h1>
              <p className="mt-5 max-w-[46ch] text-ink-600">{howItWorksPage.intro}</p>
              <LinkButton
                href={nav.ctaJoin.href}
                variant="accent"
                className="mt-7"
              >
                {nav.ctaJoin.label}
              </LinkButton>
            </div>

            <div className="overflow-hidden rounded-[2px]">
              <Image
                src={howItWorksPage.heroPhoto.src}
                alt={howItWorksPage.heroPhoto.alt}
                width={howItWorksPage.heroPhoto.width}
                height={howItWorksPage.heroPhoto.height}
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-[280px] w-full object-cover sm:h-[360px] md:h-[420px]"
              />
            </div>
          </div>
        </Section>

        <Section ariaLabel="How we describe progress" className="!py-14 border-t border-ink-100 bg-paper-muted sm:!py-20">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
              {howItWorksPage.statusLegend.heading}
            </h2>
            <p className="mt-3 text-ink-600">{howItWorksPage.statusLegend.intro}</p>
          </div>

          <div className="mt-8 divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-100 bg-white sm:grid sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {howItWorksPage.stageLegend.map((item) => (
              <div key={item.stage} className="flex items-start gap-3 p-5">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper-muted text-ink-500"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    {legendIcons[item.stage]}
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">{item.label}</p>
                  <p className="mt-1 text-sm text-ink-500">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm text-ink-400">{howItWorksPage.statusLegend.disclosure}</p>
        </Section>

        <Section ariaLabel="The five stages" className="border-t border-ink-100">
          <ol className="flex flex-col gap-14">
            {howItWorksPage.stages.map((stage) => (
              <li key={stage.id} id={stage.id} className="border-t border-ink-100 pt-14 first:border-t-0 first:pt-0">
                <div className="max-w-2xl">
                  <p aria-hidden="true" className="font-serif text-sm font-medium text-accent">
                    {stage.number}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-ink-900 sm:text-3xl">{stage.title}</h2>
                  <p className="mt-2 text-base font-medium text-ink-500">{stage.tagline}</p>
                  <p className="mt-5 text-ink-700">{stage.intendedExperience}</p>

                  {stage.todayBody && (
                    <div className="mt-6 border-l-2 border-accent/30 pl-4">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-dark">
                        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        During the pilot
                      </p>
                      <p className="mt-1 text-sm text-ink-600">{stage.todayBody}</p>
                    </div>
                  )}

                  {stage.plannedNote && (
                    <div className="mt-4 border-l-2 border-ink-200 pl-4">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-400">
                        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full border border-ink-400" />
                        Planned
                      </p>
                      <p className="mt-1 text-sm text-ink-500">{stage.plannedNote}</p>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-14 max-w-2xl text-sm text-ink-500">{howItWorksPage.note}</p>
        </Section>

        <Section ariaLabel="What's next for LOTACHI" className="border-t border-ink-100 bg-ink-900 text-paper">
          <Eyebrow variant="inverse">{howItWorksPage.whatsNext.eyebrow}</Eyebrow>
          <h2 className="mt-2 max-w-xl font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            {howItWorksPage.whatsNext.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-ink-300">{howItWorksPage.whatsNext.intro}</p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {howItWorksPage.whatsNext.items.map((item) => (
              <div key={item.title} className="flex gap-3 rounded-2xl border border-ink-700 bg-ink-800/60 p-5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    {icons[item.icon]}
                  </svg>
                </span>
                <div>
                  <h3 className="font-serif text-base font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-ink-300">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section ariaLabel="Who this is for" className="border-t border-ink-100">
          <h2 className="max-w-[18ch] font-serif text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
            {howItWorksPage.forHeading}
          </h2>

          <div className="mt-8 grid gap-10 sm:grid-cols-2 sm:gap-12">
            <div className="border-t border-ink-900 pt-5">
              <h3 className="font-serif text-2xl font-semibold text-ink-900">{howItWorksPage.forModels.heading}</h3>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink-400">
                {howItWorksPage.forModels.opportunityTypesHeading}
              </p>
              <p className="mt-1 font-serif text-lg text-ink-700">
                {howItWorksPage.forModels.opportunityTypes.join(" · ")}
              </p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-ink-400">
                {howItWorksPage.forModels.caveatsHeading}
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                {howItWorksPage.forModels.caveats.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-ink-600">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <LinkButton href={nav.ctaModel.href} variant="outline" className="mt-6">
                {howItWorksPage.forModels.ctaLabel}
              </LinkButton>
            </div>

            <div className="border-t border-ink-900 pt-5">
              <h3 className="font-serif text-2xl font-semibold text-ink-900">{howItWorksPage.forProviders.heading}</h3>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink-400">
                {howItWorksPage.forProviders.audiencesHeading}
              </p>
              <p className="mt-1 font-serif text-lg text-ink-700">
                {howItWorksPage.forProviders.audiences.join(" · ")}
              </p>
              <LinkButton href={nav.ctaProvider.href} variant="outline" className="mt-6">
                {howItWorksPage.forProviders.ctaLabel}
              </LinkButton>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
