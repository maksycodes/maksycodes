import Link from "next/link";
import { howItWorksTeaser, modelCareStandardTeaser } from "@/content/home";
import { standardsPage } from "@/content/standards";
import { Container } from "../ui/Container";

// Large-type statement, not boxed feature cards: both "how it works" and
// "our standards" read as plain, left-aligned, generously-spaced text —
// deliberately avoiding the icon-circle-and-card grid pattern used
// elsewhere on the site (and all over templated landing pages).
export function TrustSection() {
  const principles = modelCareStandardTeaser.principleHeadings
    .map((heading) => standardsPage.principles.find((principle) => principle.heading === heading))
    .filter((principle): principle is (typeof standardsPage.principles)[number] => Boolean(principle));

  return (
    // Hidden on mobile: this is the full "how it works" / "our standards"
    // detail, already reachable from the mobile nav (How It Works, Our
    // Standards) — keeps the mobile homepage to hero + examples + footer.
    <section aria-label="How it works, and what we promise" className="hidden border-b border-ink-100 py-14 sm:block sm:py-20">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
              {howItWorksTeaser.heading}
            </h2>
            <ol className="mt-6 flex flex-col gap-5">
              {howItWorksTeaser.steps.map((step) => (
                <li key={step.number}>
                  <p className="font-serif text-lg font-semibold text-ink-900">
                    <span className="text-ink-400">{step.number}.</span> {step.title}
                  </p>
                  <p className="mt-1 text-ink-600">{step.body}</p>
                </li>
              ))}
            </ol>
            <Link href={howItWorksTeaser.moreLink.href} className="mt-6 inline-block text-sm font-semibold text-accent-dark hover:underline">
              {howItWorksTeaser.moreLink.label} →
            </Link>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
              {modelCareStandardTeaser.heading}
            </h2>
            <p className="mt-4 text-ink-600">{modelCareStandardTeaser.intro}</p>
            <ul className="mt-6 flex flex-col gap-5">
              {principles.map((principle) => (
                <li key={principle.heading}>
                  <p className="font-serif text-lg font-semibold text-ink-900">{principle.heading}</p>
                  <p className="mt-1 text-ink-600">{principle.body}</p>
                </li>
              ))}
            </ul>
            <Link href={modelCareStandardTeaser.moreLink.href} className="mt-6 inline-block text-sm font-semibold text-accent-dark hover:underline">
              {modelCareStandardTeaser.moreLink.label} →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
