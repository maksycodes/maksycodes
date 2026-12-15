import { opportunityDiscovery } from "@/content/home";
import { Container } from "../ui/Container";
import { OpportunityCarousel } from "./OpportunityCarousel";
import { ExampleOpportunityCard } from "./ExampleOpportunityCard";

// Three cards by default (the shorter homepage) — the rest of
// opportunityDiscovery.items stays in content/home.ts so the category
// filter (wired up in Part 5) has something to reveal.
const DEFAULT_VISIBLE = 3;

export function MarketOpportunitySection() {
  const visibleItems = opportunityDiscovery.items.slice(0, DEFAULT_VISIBLE);

  return (
    <section aria-label={opportunityDiscovery.heading} className="border-t border-ink-100">
      <Container className="py-10 sm:py-14">
        <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
          {opportunityDiscovery.heading}
        </h2>
        <p className="mt-2 text-sm text-ink-600">
          <span className="font-semibold text-ink-900">{opportunityDiscovery.subheading}</span> {opportunityDiscovery.subheadingRest}
        </p>

        {/* Mobile: a horizontal scroll-snap carousel. sm and up: the borderless grid. */}
        <div className="mt-6 sm:hidden">
          <OpportunityCarousel items={visibleItems} />
        </div>
        <div className="mt-6 hidden sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <ExampleOpportunityCard key={item.opportunityId} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
