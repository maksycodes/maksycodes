import type { Metadata } from "next";
import type { ReactNode } from "react";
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

// The three locked labels ("Available now" / "Pilot" / "Planned") plus the
// new, unlocked "intended experience" framing, built from stageLegend
// rather than duplicating its wording. See howItWorksPage.ts.
const framings = [
  { stage: "intended", ...howItWorksPage.intendedFraming },
  ...howItWorksPage.stageLegend.map((item) => ({ stage: item.stage, label: item.label, body: item.body })),
];

const pillStyles: Record<string, string> = {
  available: "border-accent text-accent-dark",
  pilot: "border-ink-300 text-ink-700",
  future: "border-ink-200 text-ink-400",
};

function StagePill({ stage }: { stage: "available" | "pilot" | "future" }) {
  const label = howItWorksPage.stageLegend.find((item) => item.stage === stage)?.label ?? stage;
  return (
    <span
      className={`inline-flex w-fit shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wide ${pillStyles[stage]}`}
    >
      {label}
    </span>
  );
}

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
          <div className="max-w-2xl">
            <Badge tone="accent">{howItWorksPage.eyebrow}</Badge>
            <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{howItWorksPage.heading}</h1>
            <p className="mt-5 text-ink-600">{howItWorksPage.intro}</p>
            <LinkButton
              href={nav.ctaModel.href}
              variant="accent"
              className="mt-7"
            >
              {nav.ctaModel.label}
            </LinkButton>
          </div>
        </Section>

        <Section ariaLabel="How we describe progress" className="border-t border-ink-100 bg-paper-muted">
          <p className="max-w-2xl text-sm font-medium text-ink-700">{howItWorksPage.framingsIntro}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {framings.map((item) => (
              <div key={item.stage} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent-dark">{item.label}</p>
                <p className="mt-2 text-sm text-ink-600">{item.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section ariaLabel="The five stages" className="border-t border-ink-100">
          <ol className="flex flex-col gap-10">
            {howItWorksPage.stages.map((stage) => (
              <li key={stage.id} id={stage.id} className="flex gap-5 border-t border-ink-100 pt-10 first:border-t-0 first:pt-0 sm:gap-6">
                <span aria-hidden="true" className="shrink-0 text-sm font-medium text-accent">
                  {stage.number}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-serif text-xl font-semibold text-ink-900 sm:text-2xl">{stage.title}</h2>
                  <p className="mt-1 text-sm font-medium text-ink-500">{stage.tagline}</p>
                  <p className="mt-3 max-w-2xl text-ink-700">{stage.intendedExperience}</p>

                  {stage.plannedNote && (
                    <p className="mt-3 flex flex-wrap items-start gap-2 text-sm text-ink-500">
                      <StagePill stage="future" />
                      <span>{stage.plannedNote}</span>
                    </p>
                  )}

                  <details className="group mt-4">
                    <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-accent-dark [&::-webkit-details-marker]:hidden">
                      <StagePill stage="pilot" />
                      <span>{stage.todayHeading}</span>
                      <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-90">
                        →
                      </span>
                    </summary>
                    <p className="mt-3 max-w-2xl rounded-xl border border-ink-100 bg-paper-muted p-4 text-sm text-ink-600 motion-safe:group-open:animate-rise-in">
                      {stage.todayBody}
                    </p>
                  </details>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-12 max-w-2xl rounded-xl border border-ink-200 bg-paper-muted p-5 text-sm text-ink-600 shadow-sm">
            {howItWorksPage.note}
          </p>
        </Section>

        <Section ariaLabel="What's next for LOTACHI" className="border-t border-ink-100 bg-ink-900 text-paper">
          <Eyebrow>{howItWorksPage.whatsNext.eyebrow}</Eyebrow>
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
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="rounded-2xl border border-ink-100 bg-paper-muted p-6 shadow-sm sm:p-8">
              <h2 className="font-serif text-sm font-semibold text-ink-900">{howItWorksPage.forModels.heading}</h2>
              <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-ink-400">
                {howItWorksPage.forModels.opportunityTypesHeading}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {howItWorksPage.forModels.opportunityTypes.map((item) => (
                  <li key={item} className="rounded-full border border-ink-200 px-3 py-1 text-sm text-ink-600">
                    {item}
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 text-xs font-semibold uppercase tracking-wide text-ink-400">
                {howItWorksPage.forModels.caveatsHeading}
              </h3>
              <ul className="mt-3 flex flex-col gap-2">
                {howItWorksPage.forModels.caveats.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-ink-600">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <LinkButton href={nav.ctaModel.href} variant="outline" className="mt-6">
                {nav.ctaModel.label}
              </LinkButton>
            </div>

            <div className="rounded-2xl border border-ink-100 bg-paper-muted p-6 shadow-sm sm:p-8">
              <h2 className="font-serif text-sm font-semibold text-ink-900">{howItWorksPage.forProviders.heading}</h2>
              <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-ink-400">
                {howItWorksPage.forProviders.audiencesHeading}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {howItWorksPage.forProviders.audiences.map((item) => (
                  <li key={item} className="rounded-full border border-ink-200 px-3 py-1 text-sm text-ink-600">
                    {item}
                  </li>
                ))}
              </ul>
              <LinkButton href={nav.ctaProvider.href} variant="outline" className="mt-6">
                {nav.ctaProvider.label}
              </LinkButton>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
