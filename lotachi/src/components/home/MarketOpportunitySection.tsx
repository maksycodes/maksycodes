"use client";

import { opportunityDiscovery, exampleOpportunities } from "@/content/home";
import { categoryById, CategoryId } from "@/content/taxonomy";
import { Container } from "../ui/Container";
import { ctas } from "@/content/global";
import { LinkButton } from "../ui/Button";
import { OpportunityCarousel } from "./OpportunityCarousel";
import { ExampleOpportunityCard } from "./ExampleOpportunityCard";
import { useOpportunityFilter } from "./OpportunityFilterContext";

// Three cards by default (the shorter homepage); the rest of
// opportunityDiscovery.items stays in content/home.ts for the category
// filter below to reveal. When a category tile is selected, every matching
// example shows (not capped at three); if none match, an empty state with
// a join CTA shows instead.
const DEFAULT_VISIBLE = 3;

export function MarketOpportunitySection() {
  const { selectedSlug, select } = useOpportunityFilter();
  const selectedTile = selectedSlug ? { id: selectedSlug, label: categoryById(selectedSlug as CategoryId).label } : null;

  const items =
    selectedTile === null
      ? opportunityDiscovery.items.slice(0, DEFAULT_VISIBLE)
      : opportunityDiscovery.items.filter((item) => {
          const opportunity = exampleOpportunities.find((entry) => entry.id === item.opportunityId);
          return opportunity?.categoryId === selectedTile.id;
        });

  const announcement =
    selectedTile === null
      ? ""
      : items.length > 0
        ? `Showing ${items.length} example${items.length === 1 ? "" : "s"} in ${selectedTile.label}.`
        : opportunityDiscovery.emptyState.replace("{category}", selectedTile.label);

  return (
    <section id="opportunities" aria-label={opportunityDiscovery.heading} className="border-t border-ink-100">
      <Container className="py-10 sm:py-14">
        <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
          {opportunityDiscovery.heading}
        </h2>
        <p className="mt-2 text-sm text-ink-600">
          <span className="font-semibold text-ink-900">{opportunityDiscovery.subheading}</span> {opportunityDiscovery.subheadingRest}
          {selectedTile && (
            <>
              {" "}
              <button
                type="button"
                onClick={() => select(null)}
                className="font-medium text-accent underline underline-offset-2 hover:text-accent-dark"
              >
                {opportunityDiscovery.showAllLabel}
              </button>
            </>
          )}
        </p>

        <p role="status" aria-live="polite" className="sr-only">
          {announcement}
        </p>

        {items.length === 0 ? (
          <div className="mt-8 max-w-md border border-ink-100 bg-paper-muted p-6">
            <p className="text-ink-600">{opportunityDiscovery.emptyState.replace("{category}", selectedTile?.label ?? "")}</p>
            <LinkButton href={ctas.chiChi.href} variant="accent" className="mt-4">
              {ctas.chiChi.label}
            </LinkButton>
          </div>
        ) : (
          <>
            {/* Mobile: a horizontal scroll-snap carousel. sm and up: the borderless grid. */}
            <div className="mt-6 sm:hidden">
              <OpportunityCarousel items={items} />
            </div>
            <div className="mt-6 hidden sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
              {items.map((item) => (
                <ExampleOpportunityCard key={item.opportunityId} item={item} />
              ))}
            </div>
          </>
        )}
      </Container>
    </section>
  );
}
