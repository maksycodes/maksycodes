"use client";

import { useEffect, useRef, useState } from "react";

// A single slow fade + letter-spacing settle, played once the first time the
// "Chi Chi" headword scrolls into view — nowhere else on the site. The
// pre-reveal state starts at 60% opacity rather than 0: this is real content
// (the dictionary headword, not a decorative flourish), so it's never
// actually invisible — 60% against the blush background still clears the
// large-text 3:1 contrast minimum with margin, so it reads correctly for a
// crawler, a full-page capture, or a reader who never scrolls this far,
// while still looking like a clear fade-in for everyone who does.
const PRE_REVEAL_OPACITY = 0.6;

export function ChiChiWordReveal({ word }: { word: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [armed, setArmed] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setArmed(true);
  }, []);

  useEffect(() => {
    if (!armed || !ref.current) return;
    const node = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [armed]);

  return (
    <span
      ref={ref}
      style={
        armed
          ? {
              opacity: revealed ? 1 : PRE_REVEAL_OPACITY,
              letterSpacing: revealed ? "normal" : "0.04em",
              transition: "opacity 900ms ease-out, letter-spacing 900ms ease-out",
            }
          : undefined
      }
    >
      {word}
    </span>
  );
}
