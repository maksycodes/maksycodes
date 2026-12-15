"use client";

import { useEffect, useRef } from "react";
import { marketOpportunity } from "@/content/home";
import { Container } from "../ui/Container";

const COUNT_UP_DURATION_MS = 1200;

function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

// One compact stat band, shown at every width (unlike the old
// supply-statement block this replaces, which was desktop-only). The "129"
// is rendered as its own element so it can count up from 0 the first time
// it's in view (Part 6) — the full final number is already in the static
// markup below, so no-JS visitors and screen readers always see "129",
// never an animated intermediate value.
export function StatBand() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element: HTMLSpanElement | null = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = marketOpportunity.statNumber;
    let animationFrame: number;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / COUNT_UP_DURATION_MS);
          element.textContent = String(Math.round(easeOut(progress) * target));
          if (progress < 1) {
            animationFrame = window.requestAnimationFrame(tick);
          } else {
            element.textContent = String(target);
          }
        };
        animationFrame = window.requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className="bg-ink-900 py-10 text-paper sm:py-14">
      <Container className="flex flex-col gap-3">
        <h2 className="max-w-[24ch] font-serif text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
          <span ref={ref} data-stat-number={marketOpportunity.statNumber}>
            {marketOpportunity.statNumber}
          </span>
          {marketOpportunity.heading.slice(String(marketOpportunity.statNumber).length)}
        </h2>
        <p className="max-w-[52ch] text-sm leading-relaxed text-ink-100 sm:text-base">{marketOpportunity.intro}</p>
        <p className="max-w-[60ch] text-xs text-ink-300">{marketOpportunity.sourceNote}</p>
      </Container>
    </div>
  );
}
