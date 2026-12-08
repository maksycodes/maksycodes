"use client";

import { useState } from "react";
import Image from "next/image";
import { opportunityDiscovery, exampleOpportunities } from "@/content/home";

type Item = (typeof opportunityDiscovery.items)[number];
type Opportunity = (typeof exampleOpportunities)[number];

// Same real transparency fields as the desktop grid's <details> — a plain
// tap-to-expand toggle here (not a native <details>) only so its open state
// can push the card taller without a fixed-height, scroll-inside-a-scroll
// container, which is what made the previous version hard to read.
function DetailsToggle({ opportunity }: { opportunity: Opportunity }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        className="mt-2 self-start text-sm font-semibold text-ink-700"
      >
        {expanded ? "Hide details" : "View details"} <span aria-hidden="true">{expanded ? "↑" : "→"}</span>
      </button>
      {expanded && (
        <div className="mt-3 flex flex-col gap-3 border-t border-ink-100 pt-3 text-sm text-ink-600">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-400">Who performs it</h4>
            <p className="mt-1">{opportunity.performedBy}</p>
            <p className="mt-1 text-ink-500">{opportunity.supervision}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-400">Eligibility</h4>
            <ul className="mt-1 flex flex-col gap-1">
              {opportunity.eligibility.map((rule) => (
                <li key={rule} className="flex gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-400" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-400">Aftercare</h4>
            <p className="mt-1">
              {opportunity.aftercareProvided
                ? "Written aftercare from the provider is attached once your booking is complete, along with how to contact them afterwards."
                : "No specific aftercare applies to this opportunity."}
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-400">Cancellations</h4>
            <p className="mt-1">{opportunity.cancellationPolicy}</p>
          </div>
        </div>
      )}
    </>
  );
}

function OpportunityCard({ item, opportunity }: { item: Item; opportunity: Opportunity }) {
  return (
    <div className="w-[82vw] max-w-sm shrink-0 snap-center overflow-hidden rounded-[1.25rem] bg-white shadow-md">
      <div className="relative aspect-[4/5] w-full">
        <Image src={item.image.src} alt={item.image.alt} fill sizes="82vw" className="object-cover" />
      </div>
      <div className="flex flex-col gap-1 p-5">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.04em] text-accent-dark">Illustrative</p>
        <h3 className="font-serif text-lg font-medium leading-snug text-ink-900">{opportunity.title}</h3>
        <p className="text-sm text-ink-500">
          {opportunity.category} · {opportunity.location}
        </p>
        <span className="mt-1 font-serif text-xl font-semibold text-ink-900">{opportunity.modelPrice}</span>
        <DetailsToggle opportunity={opportunity} />
      </div>
    </div>
  );
}

// Mobile-only (see MarketOpportunitySection): a plain horizontal
// scroll-snap carousel — ordinary touch scrolling, not a custom drag
// gesture, and each card's height is whatever its content needs rather
// than a fixed box, so the expanded details read like a normal card
// instead of a cramped scroll-within-a-scroll.
export function OpportunityCarousel() {
  const items = opportunityDiscovery.items;

  return (
    <div>
      <div
        role="group"
        aria-label="Example opportunities"
        className="-mx-6 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-6 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => {
          const opportunity = exampleOpportunities.find((entry) => entry.id === item.opportunityId);
          if (!opportunity) return null;
          return <OpportunityCard key={item.opportunityId} item={item} opportunity={opportunity} />;
        })}
      </div>
      <p className="mt-3 text-xs text-ink-400">Swipe to see more →</p>
    </div>
  );
}
