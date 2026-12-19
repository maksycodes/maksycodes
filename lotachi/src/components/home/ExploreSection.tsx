"use client";

import Image from "next/image";
import { useState } from "react";
import { categoryExplorer, exampleOpportunities, opportunityDiscovery } from "@/content/home";
import { categoryById, CategoryId } from "@/content/taxonomy";
import { ctas } from "@/content/global";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";
import { OpportunityCarousel } from "./OpportunityCarousel";
import { ExampleOpportunityCard } from "./ExampleOpportunityCard";

// Treatment categories and illustrative examples in one section (concise
// homepage, 19 Dec). The nine categories are compact chips with a small
// thumbnail; nothing is selected by default, so the detail panel only
// appears when someone taps a category (tap again, or Close, to hide it).
// Selecting a category also filters the examples underneath.
const DEFAULT_VISIBLE = 3;

function examplesFor(categoryId: CategoryId | null) {
  if (categoryId === null) return opportunityDiscovery.items.slice(0, DEFAULT_VISIBLE);
  return opportunityDiscovery.items.filter(
    (item) => exampleOpportunities.find((entry) => entry.id === item.opportunityId)?.categoryId === categoryId,
  );
}

export function ExploreSection() {
  const [selected, setSelected] = useState<CategoryId | null>(null);
  const category = selected ? categoryById(selected) : null;
  const items = examplesFor(selected);

  const announcement = category
    ? items.length > 0
      ? `${category.label} selected. Showing ${items.length} example${items.length === 1 ? "" : "s"}.`
      : `${category.label} selected. ${opportunityDiscovery.emptyState.replace("{category}", category.label)}`
    : "";

  return (
    <section id="explore" aria-labelledby="explore-heading" className="scroll-mt-20 border-t border-rule">
      <Container className="py-10 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 id="explore-heading" className="font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
            {categoryExplorer.heading}
          </h2>
          <p className="text-sm text-ink-600">{categoryExplorer.intro}</p>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5" aria-label="Treatment types">
          {categoryExplorer.items.map((item) => {
            const isSelected = item.id === selected;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  aria-controls="explore-panel"
                  onClick={() => setSelected(isSelected ? null : item.id)}
                  className={`group flex min-h-[52px] w-full items-center gap-2.5 rounded-[2px] border p-1.5 pr-3 text-left text-[0.8125rem] font-medium leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:text-sm ${
                    isSelected
                      ? "border-ink-900 bg-ink-900 text-paper"
                      : "border-ink-900/15 bg-paper text-ink-900 hover:border-ink-900/30 hover:bg-blush-light"
                  }`}
                >
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[2px]">
                    <Image src={item.image.src} alt="" fill sizes="40px" className="object-cover" />
                  </span>
                  {categoryById(item.id).label}
                </button>
              </li>
            );
          })}
        </ul>

        <p role="status" aria-live="polite" className="sr-only">
          {announcement}
        </p>

        <div id="explore-panel">
          {category && (
            <div className="mt-3 bg-ink-900 p-5 text-paper sm:p-6 motion-safe:animate-rise-in">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blush">{categoryExplorer.status}</p>
                  <h3 className="mt-2 font-serif text-2xl font-medium leading-tight tracking-tight sm:text-3xl">{category.label}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="-mr-2 -mt-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-sm font-medium text-paper/80 underline decoration-paper/30 underline-offset-4 hover:text-paper"
                >
                  {categoryExplorer.closeLabel}
                </button>
              </div>
              <div className="mt-3 grid gap-x-10 gap-y-3 text-sm lg:grid-cols-2">
                <p className="text-paper/85">{category.summary}</p>
                <div className="text-paper/85">
                  <p>
                    <span className="font-semibold text-blush">{categoryExplorer.offeredByLabel}:</span> {category.typicalProviders}
                  </p>
                  <p className="mt-2">{categoryExplorer.promise}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                <LinkButton href={`${ctas.chiChi.href}?interest=${category.id}#join-form`} variant="inverse">
                  {categoryExplorer.joinLabel}
                </LinkButton>
                <p className="text-xs text-paper/70">{categoryExplorer.joinHint.replace("{category}", category.label.toLowerCase())}</p>
              </div>
            </div>
          )}
        </div>

        <div id="opportunities" className="mt-10 scroll-mt-24 border-t border-rule pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-serif text-2xl font-medium tracking-tight text-ink-900">{opportunityDiscovery.heading}</h3>
            <p className="text-sm text-ink-600">
              <span className="font-semibold text-ink-900">{opportunityDiscovery.subheading}</span> {opportunityDiscovery.subheadingRest}
              {category && (
                <>
                  {" "}
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="font-medium text-accent underline underline-offset-2 hover:text-accent-dark"
                  >
                    {opportunityDiscovery.showAllLabel}
                  </button>
                </>
              )}
            </p>
          </div>

          {items.length === 0 ? (
            <div className="mt-6 max-w-md border border-ink-100 bg-paper-muted p-5">
              <p className="text-sm text-ink-600">{opportunityDiscovery.emptyState.replace("{category}", category?.label ?? "")}</p>
            </div>
          ) : (
            <>
              {/* Mobile: a horizontal scroll-snap carousel. sm and up: a grid. */}
              <div className="mt-5 sm:hidden">
                <OpportunityCarousel items={items} />
              </div>
              <div className="mt-6 hidden sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
                {items.map((item) => (
                  <ExampleOpportunityCard key={item.opportunityId} item={item} />
                ))}
              </div>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
