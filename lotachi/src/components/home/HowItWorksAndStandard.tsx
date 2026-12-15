import { howLotachiWorks, modelCareStrip, homepagePartnerLinks } from "@/content/home";
import { Container } from "../ui/Container";

// The homepage's compact "How it works": three steps, then a one-line
// Model Care Standard strip (no seal, no roman numerals, no principle
// list — those live at /standards), then two link blocks to the other two
// audiences. Replaces the old two-panel "How it works + Model Care
// Standard" layout and the separate four-tile "For partners" section.
export function HowItWorksAndStandard() {
  return (
    <section aria-label="How LOTACHI works" className="border-t border-ink-100">
      <Container className="py-10 sm:py-14">
        {/* grid (not flex) + items-start so each step's heading lines up
            on the same row regardless of how many lines its body wraps
            to. */}
        <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-3 sm:gap-10">
          {howLotachiWorks.steps.map((step) => (
            <div key={step.number} className="flex flex-col items-start">
              <span className="font-serif text-4xl italic text-accent">{step.number}</span>
              <h3 className="mt-2 font-serif text-xl font-medium text-ink-900">{step.title}</h3>
              <p className="mt-1 text-sm text-ink-600">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 bg-paper-muted p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-serif text-lg font-medium text-ink-900">{modelCareStrip.heading}</p>
            <p className="mt-1 text-sm text-ink-600">{modelCareStrip.body}</p>
          </div>
          <a
            href={modelCareStrip.cta.href}
            className="shrink-0 text-sm font-semibold text-ink-900 underline-offset-4 hover:underline"
          >
            {modelCareStrip.cta.label} →
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
          {[homepagePartnerLinks.providers, homepagePartnerLinks.brands].map((link) => (
            <a key={link.href} href={link.href} className="group block border-t border-ink-900 pt-4">
              <span className="inline-flex items-center font-serif text-xl font-medium text-ink-900">
                {link.label}
                <span aria-hidden="true" className="ml-1.5 text-accent transition-transform group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5">
                  →
                </span>
              </span>
              <p className="mt-1 text-sm text-ink-600">{link.body}</p>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
