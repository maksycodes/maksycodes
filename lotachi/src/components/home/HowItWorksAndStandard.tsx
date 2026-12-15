import { howLotachiWorks, modelCareStandardPanel, modelCareStandardTeaser } from "@/content/home";
import { standardsPage } from "@/content/standards";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";

// Principle heading/body text is pulled directly from standardsPage.principles
// (not duplicated here) so this teaser can never drift from the full standard.
const featuredPrinciples = modelCareStandardTeaser.principleHeadings
  .map((heading) => standardsPage.principles.find((principle) => principle.heading === heading))
  .filter((principle): principle is (typeof standardsPage.principles)[number] => Boolean(principle));

export function HowItWorksAndStandard() {
  return (
    <section aria-label={howLotachiWorks.heading} className="border-t border-ink-100">
      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-14">
          <div>
            <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
              {howLotachiWorks.heading}
            </h2>
            <p className="mt-2 text-ink-600">{howLotachiWorks.intro}</p>
          </div>
          <div className="flex flex-col">
            {howLotachiWorks.steps.map((step, index) => (
              <div
                key={step.number}
                className={`flex gap-5 py-4 ${index > 0 ? "border-t border-ink-100" : ""}`}
              >
                <span className="font-serif text-3xl italic text-accent-dark">{step.number}</span>
                <div>
                  <h3 className="font-semibold text-ink-900">{step.title}</h3>
                  <p className="mt-1 text-sm text-ink-600">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 bg-paper-muted p-6 sm:grid-cols-2 sm:gap-12 sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark">Our standard</p>
            <h3 className="mt-3 font-serif text-2xl font-medium text-ink-900">{modelCareStandardPanel.heading}</h3>
            <p className="mt-3 max-w-[40ch] text-ink-600">{modelCareStandardPanel.body}</p>
            <LinkButton href={modelCareStandardPanel.cta.href} variant="outline" className="mt-5">
              {modelCareStandardPanel.cta.label}
            </LinkButton>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {featuredPrinciples.map((principle) => (
              <div key={principle.heading}>
                <span className="mb-2 block h-0.5 w-7 bg-accent-dark" aria-hidden="true" />
                <span className="font-serif text-lg text-ink-900">{principle.heading}</span>
                <p className="mt-1 text-sm text-ink-600">{principle.body}</p>
              </div>
            ))}
          </div>
          <p className="max-w-[84ch] text-xs text-ink-500 sm:col-span-2">{modelCareStandardPanel.disclaimer}</p>
        </div>
      </Container>
    </section>
  );
}
