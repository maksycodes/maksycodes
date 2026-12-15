"use client";

import { useRef } from "react";
import { opportunityDiscovery } from "@/content/home";
import { ExampleOpportunityCard } from "./ExampleOpportunityCard";

type Item = (typeof opportunityDiscovery.items)[number];

// Mobile-only (see MarketOpportunitySection): a horizontal scroll-snap
// carousel, with real prev/next buttons as an accessible alternative to
// touch-scrolling — each scrolls by roughly one card width, and both
// expose their purpose via aria-label rather than relying on an icon alone.
export function OpportunityCarousel({ items }: { items: Item[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-carousel-card]");
    const amount = (card?.offsetWidth ?? track.clientWidth * 0.82) + 16;
    track.scrollBy({ left: amount * direction, behavior: "smooth" });
  }

  return (
    <div>
      <div
        ref={trackRef}
        role="group"
        aria-label="Example opportunities"
        className="-mx-6 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-6 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <div key={item.opportunityId} data-carousel-card className="w-[82vw] max-w-sm shrink-0 snap-center">
            <ExampleOpportunityCard item={item} />
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Show previous example opportunity"
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-ink-200 text-ink-900"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Show next example opportunity"
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-ink-200 text-ink-900"
        >
          →
        </button>
      </div>
    </div>
  );
}
