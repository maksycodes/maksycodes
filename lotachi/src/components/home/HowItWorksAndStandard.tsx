import { howLotachiWorks, modelCareStrip, homepagePartnerLinks } from "@/content/home";
import { Container } from "../ui/Container";
import { LinkButton } from "../ui/Button";
import { PathwayPanels } from "../ui/PathwayPanels";
import { StatusTag } from "../ui/StatusTag";

// The homepage's compact "How it works": three status-tagged steps (no
// decorative numbering), a one-line Model Care Standard strip, then two
// colour-blocked panels for the business audiences (providers, brands).
export function HowItWorksAndStandard() {
  return (
    <section aria-labelledby="how-it-works-heading" className="border-t border-ink-100">
      <Container className="py-10 sm:py-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="how-it-works-heading" className="font-serif text-3xl font-medium text-ink-900 sm:text-4xl">
            {howLotachiWorks.heading}
          </h2>
          <a
            href={howLotachiWorks.link.href}
            className="text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            {howLotachiWorks.link.label}
            <span aria-hidden="true"> →</span>
          </a>
        </div>
        <ol className="mt-6 grid grid-cols-1 items-start gap-6 border-t border-rule pt-6 sm:grid-cols-3 sm:gap-10">
          {howLotachiWorks.steps.map((step) => (
            <li key={step.title} className="flex flex-col items-start">
              <StatusTag status={step.status} />
              <h3 className="mt-3 font-serif text-xl font-medium text-ink-900">{step.title}</h3>
              <p className="mt-1 text-sm text-ink-600">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-3 bg-paper-muted p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-serif text-lg font-medium text-ink-900">{modelCareStrip.heading}</p>
            <p className="mt-1 text-sm text-ink-600">{modelCareStrip.body}</p>
          </div>
          <LinkButton href={modelCareStrip.cta.href} variant="outline" className="shrink-0 self-start sm:self-auto">
            {modelCareStrip.cta.label}
            <span aria-hidden="true" className="ml-2">
              →
            </span>
          </LinkButton>
        </div>

        <div className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">{homepagePartnerLinks.eyebrow}</p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-ink-900 sm:text-4xl">{homepagePartnerLinks.heading}</h2>
          <div className="mt-6">
            <PathwayPanels headingLevel={3} pathways={[homepagePartnerLinks.providers, homepagePartnerLinks.brands]} />
          </div>
        </div>
      </Container>
    </section>
  );
}
