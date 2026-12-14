"use client";

import { useRef } from "react";
import Image from "next/image";
import { opportunityDiscovery, exampleOpportunities } from "@/content/home";

type Item = (typeof opportunityDiscovery.items)[number];
type Opportunity = (typeof exampleOpportunities)[number];

function OpportunityCard({ item, opportunity }: { item: Item; opportunity: Opportunity }) {
  return (
    <div className="w-[82vw] max-w-sm shrink-0 snap-center overflow-hidden rounded-[2px] bg-paper">
      <div className="relative aspect-[4/5] w-full">
        <Image src={item.image.src} alt={item.image.alt} fill sizes="82vw" className="object-cover" />
        <p className="absolute left-3 top-3 bg-paper px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.06em] text-ink-900">
          {opportunityDiscovery.cardBadge}
        </p>
        <div className="absolute bottom-3 right-3 bg-ink-900 px-3 py-1.5 text-right text-paper">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.08em]">{opportunityDiscovery.priceLabel}</p>
          <p className="font-serif text-xl leading-tight">{opportunity.modelPrice}</p>
        </div>
      </div>
      <div className="flex flex-col gap-1 pt-3">
        <p className="text-xs font-semibold uppercase tracking-[0.04em] text-accent-dark">
          {opportunity.category} · {opportunity.location}
        </p>
        <h3 className="font-serif text-lg font-medium leading-snug text-ink-900">{opportunity.title}</h3>
        <div className="mt-2 flex flex-col gap-1.5 border-t border-ink-100 pt-2 text-sm">
          <p>
            <span className="text-ink-500">Performed by </span>
            <span className="text-ink-900">{opportunity.performedBy}</span>
          </p>
          <p>
            <span className="text-ink-500">Supervision </span>
            <span className="text-ink-900">{opportunity.supervision}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// Mobile-only (see MarketOpportunitySection): a horizontal scroll-snap
// carousel, with real prev/next buttons as an accessible alternative to
// touch-scrolling — each scrolls by roughly one card width, and both
// expose their purpose via aria-label rather than relying on an icon alone.
export function OpportunityCarousel() {
  const items = opportunityDiscovery.items;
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
        {items.map((item) => {
          const opportunity = exampleOpportunities.find((entry) => entry.id === item.opportunityId);
          if (!opportunity) return null;
          return (
            <div key={item.opportunityId} data-carousel-card>
              <OpportunityCard item={item} opportunity={opportunity} />
            </div>
          );
        })}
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
