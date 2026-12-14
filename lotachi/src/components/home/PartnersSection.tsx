import { partnersSection } from "@/content/home";
import { Container } from "../ui/Container";

// Two visually distinct columns (a vertical divider, independent headings)
// so providers and brands read as separate paths rather than one
// afterthought — without competing with the consumer-first content above it.
export function PartnersSection() {
  return (
    <section aria-label={partnersSection.eyebrow} className="border-t border-ink-100">
      <Container className="py-10 sm:py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">{partnersSection.eyebrow}</p>
        <div className="mt-4 grid gap-8 sm:grid-cols-2 sm:divide-x sm:divide-ink-100">
          <div className="sm:pr-10">
            <h2 className="font-serif text-xl font-medium text-ink-900 sm:text-2xl">{partnersSection.academies.heading}</h2>
            <p className="mt-2 text-sm text-ink-600">{partnersSection.academies.body}</p>
            <a
              href={partnersSection.academies.cta.href}
              className="mt-4 inline-block text-sm font-semibold text-ink-900 underline-offset-4 hover:underline"
            >
              {partnersSection.academies.cta.label} →
            </a>
          </div>
          <div className="sm:pl-10">
            <h2 className="font-serif text-xl font-medium text-ink-900 sm:text-2xl">{partnersSection.brands.heading}</h2>
            <p className="mt-2 text-sm text-ink-600">{partnersSection.brands.body}</p>
            <a
              href={partnersSection.brands.cta.href}
              className="mt-4 inline-block text-sm font-semibold text-ink-900 underline-offset-4 hover:underline"
            >
              {partnersSection.brands.cta.label} →
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
