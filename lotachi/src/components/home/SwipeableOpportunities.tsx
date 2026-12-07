"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import type { PanInfo } from "framer-motion";
import { opportunityDiscovery, exampleOpportunities } from "@/content/home";

type Item = (typeof opportunityDiscovery.items)[number];
type Opportunity = (typeof exampleOpportunities)[number];

const SWIPE_DISTANCE = 90;
const SWIPE_VELOCITY = 450;

// Same real transparency fields as the desktop grid's <details> — collapsed
// behind a tap rather than a native <details> here, since the card itself is
// a drag surface. onPointerDown stopPropagation keeps the tap from being
// read as the start of a swipe.
function DetailsToggle({ opportunity }: { opportunity: Opportunity }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <button
        type="button"
        onPointerDown={(event) => event.stopPropagation()}
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        className="mt-2 self-start text-xs font-semibold text-ink-700"
      >
        {expanded ? "Hide details" : "View details"} <span aria-hidden="true">{expanded ? "↑" : "→"}</span>
      </button>
      {expanded && (
        <div
          onPointerDown={(event) => event.stopPropagation()}
          className="mt-3 flex flex-col gap-3 border-t border-ink-100 pt-3 text-sm text-ink-600"
        >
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

function CardFace({ item, opportunity }: { item: Item; opportunity: Opportunity }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-xl">
      <div className="relative h-3/5 shrink-0 overflow-hidden">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="90vw"
          draggable={false}
          className="pointer-events-none object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 overflow-y-auto p-5">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.04em] text-accent-dark">Illustrative</p>
        <h3 className="font-serif text-lg font-medium leading-snug text-ink-900">{opportunity.title}</h3>
        <p className="text-xs text-ink-500">
          {opportunity.category} · {opportunity.location}
        </p>
        <span className="mt-1 font-serif text-xl font-semibold text-ink-900">{opportunity.modelPrice}</span>
        <DetailsToggle opportunity={opportunity} />
      </div>
    </div>
  );
}

// Mobile-only (see MarketOpportunitySection): a draggable card deck, swipe
// left/right to move through the examples, with the next card peeking
// behind. Buttons and a position count give the same control without a
// touchscreen, and swiping is purely for moving through the deck — nothing
// here is "liked" or "passed" the way a real Tinder card would be.
export function SwipeableOpportunities() {
  const items = opportunityDiscovery.items;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-10, 10]);

  const advance = (dir: 1 | -1) => {
    setDirection(dir);
    setIndex((current) => (current + dir + items.length) % items.length);
    x.set(0);
  };

  const handleDragEnd = (_event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    if (info.offset.x <= -SWIPE_DISTANCE || info.velocity.x <= -SWIPE_VELOCITY) {
      advance(1);
    } else if (info.offset.x >= SWIPE_DISTANCE || info.velocity.x >= SWIPE_VELOCITY) {
      advance(-1);
    }
  };

  const current = items[index];
  const opportunity = exampleOpportunities.find((entry) => entry.id === current.opportunityId);
  const nextItem = items[(index + 1) % items.length];
  const nextOpportunity = exampleOpportunities.find((entry) => entry.id === nextItem.opportunityId);
  if (!opportunity) return null;

  return (
    <div className="flex flex-col items-center gap-5" role="group" aria-label="Example opportunities, swipeable cards">
      <div className="relative h-[27rem] w-full max-w-sm">
        {nextOpportunity && (
          <div aria-hidden="true" className="absolute inset-0 translate-y-2 scale-[0.96] opacity-70">
            <CardFace item={nextItem} opportunity={nextOpportunity} />
          </div>
        )}
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={index}
            className="absolute inset-0 touch-pan-y"
            style={{ x, rotate: prefersReducedMotion ? 0 : rotate }}
            drag={prefersReducedMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.9}
            onDragEnd={handleDragEnd}
            initial={{ x: prefersReducedMotion ? 0 : direction * 60, opacity: prefersReducedMotion ? 1 : 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{
              x: prefersReducedMotion ? 0 : direction * -300,
              opacity: prefersReducedMotion ? 1 : 0,
              rotate: prefersReducedMotion ? 0 : direction * -12,
            }}
            transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 32 }}
          >
            <CardFace item={current} opportunity={opportunity} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-5">
        <button
          type="button"
          aria-label="Previous example"
          onClick={() => advance(-1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-700"
        >
          <span aria-hidden="true">←</span>
        </button>
        <p className="min-w-[3.5ch] text-center text-xs text-ink-500">
          {index + 1} / {items.length}
        </p>
        <button
          type="button"
          aria-label="Next example"
          onClick={() => advance(1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-700"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
