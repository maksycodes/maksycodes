"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { categoryExplorer, exampleOpportunities, opportunityDiscovery } from "@/content/home";
import { categoryById, CategoryId } from "@/content/taxonomy";
import { ctas } from "@/content/global";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";
import { useOpportunityFilter } from "./OpportunityFilterContext";

// Which categories have at least one illustrative example card below.
const categoriesWithExamples = new Set(
  opportunityDiscovery.items
    .map((item) => exampleOpportunities.find((o) => o.id === item.opportunityId)?.categoryId)
    .filter(Boolean),
);

// The homepage category explorer: nine tiles from the shared taxonomy, one
// always selected, and a colour-blocked panel describing that category with
// a link into early-access registration (category preselected on /models).
// "See an illustrative example" filters the example cards further down.
export function CategoryExplorer() {
  const [selected, setSelected] = useState<CategoryId>(categoryExplorer.items[0].id);
  const panelRef = useRef<HTMLDivElement>(null);
  const { select } = useOpportunityFilter();
  const category = categoryById(selected);
  const hasExample = categoriesWithExamples.has(selected);

  function choose(id: CategoryId) {
    setSelected(id);
    // On a phone the panel sits under the grid: bring it into view.
    const panel = panelRef.current;
    if (panel && window.matchMedia("(max-width: 1023px)").matches) {
      const rect = panel.getBoundingClientRect();
      if (rect.top > window.innerHeight - 120) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        panel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
      }
    }
  }

  function showExample() {
    select(selected);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("opportunities")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  return (
    <section id="explore" aria-labelledby="explore-heading" className="scroll-mt-20 border-t border-rule">
      <Container className="py-10 sm:py-14">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">{categoryExplorer.eyebrow}</p>
        <h2 id="explore-heading" className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
          {categoryExplorer.heading}
        </h2>
        <p className="mt-2 max-w-[52ch] text-ink-600">{categoryExplorer.intro}</p>

        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <ul className="grid grid-cols-3 gap-2 sm:gap-3 lg:col-span-7" aria-label="Treatment types">
            {categoryExplorer.items.map((item) => {
              const isSelected = item.id === selected;
              const label = categoryById(item.id).label;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-controls="explore-panel"
                    onClick={() => choose(item.id)}
                    className="group relative block w-full overflow-hidden rounded-[2px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <span className="block aspect-square overflow-hidden">
                      <Image
                        src={item.image.src}
                        alt=""
                        width={item.image.width}
                        height={item.image.height}
                        sizes="(min-width: 1024px) 18vw, 31vw"
                        className={`h-full w-full object-cover transition duration-300 motion-safe:group-hover:scale-[1.03] ${
                          isSelected ? "" : "opacity-90"
                        }`}
                      />
                    </span>
                    {/* Label on a solid band, not over the photo, so it
                        stays legible on every image. */}
                    <span
                      className={`block min-h-[3.25rem] px-2.5 py-2 text-[0.8rem] font-medium leading-tight sm:text-sm ${
                        isSelected ? "bg-ink-900 text-paper" : "bg-paper-muted text-ink-900 group-hover:bg-blush-light"
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div
            id="explore-panel"
            ref={panelRef}
            aria-live="polite"
            className="scroll-mt-24 bg-ink-900 p-6 text-paper sm:p-8 lg:sticky lg:top-24 lg:col-span-5 lg:self-start"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blush">{categoryExplorer.status}</p>
            <h3 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">{category.label}</h3>
            <p className="mt-3 text-paper/85">{category.summary}</p>
            <dl className="mt-5 border-t border-paper/20 pt-4 text-sm">
              <dt className="font-semibold text-blush">{categoryExplorer.offeredByLabel}</dt>
              <dd className="mt-1 text-paper/85">{category.typicalProviders}</dd>
            </dl>
            <p className="mt-4 text-sm text-paper/85">{categoryExplorer.promise}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <LinkButton href={`${ctas.chiChi.href}?interest=${category.id}#join-form`} variant="inverse">
                {categoryExplorer.joinLabel}
              </LinkButton>
              {hasExample && (
                <button
                  type="button"
                  onClick={showExample}
                  className="min-h-[44px] text-sm font-medium text-paper underline decoration-paper/40 underline-offset-4 hover:decoration-paper"
                >
                  {categoryExplorer.exampleLabel}
                </button>
              )}
            </div>
            <p className="mt-3 text-xs text-paper/70">
              {categoryExplorer.joinHint.replace("{category}", category.label.toLowerCase())}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
