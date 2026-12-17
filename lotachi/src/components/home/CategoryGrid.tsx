"use client";

import Image from "next/image";
import { categoryGrid } from "@/content/home";
import { Container } from "../ui/Container";
import { useOpportunityFilter } from "./OpportunityFilterContext";

// A browsing entry point that's also (Part 5) the category filter for the
// example cards in MarketOpportunitySection, via OpportunityFilterContext.
// Tapping a tile again, or tapping the one already selected, clears the
// filter back to the unfiltered default view.
export function CategoryGrid() {
  const { selectedSlug, toggle } = useOpportunityFilter();

  // The filtered cards render in MarketOpportunitySection, a separate
  // section further down the page — without this, selecting a tile had no
  // visible effect until you scrolled down yourself, which read as broken.
  function handleSelect(slug: string) {
    const wasSelected = selectedSlug === slug;
    toggle(slug);
    if (!wasSelected) {
      document.getElementById("opportunities")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section id="explore" aria-label="Explore by treatment" className="scroll-mt-20">
      <Container className="py-10 sm:py-14">
        <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">{categoryGrid.heading}</h2>
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
          {categoryGrid.items.map((item) => {
            const selected = selectedSlug === item.slug;
            return (
              <button
                key={item.slug}
                type="button"
                aria-pressed={selected}
                onClick={() => handleSelect(item.slug)}
                className="group text-left"
              >
                <div
                  className={`aspect-square overflow-hidden rounded-[2px] ring-1 ring-inset transition-shadow ${
                    selected ? "ring-ink-900" : "ring-transparent"
                  }`}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    sizes="(min-width: 640px) 16vw, 33vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p
                  className={`mt-2 border-b-2 pb-0.5 text-sm font-medium text-ink-900 ${
                    selected ? "border-ink-900" : "border-transparent"
                  }`}
                >
                  {item.label}
                </p>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
