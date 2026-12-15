"use client";

import { useEffect, useRef, useState } from "react";

// A single slow fade + letter-spacing settle, played once the first time the
// "Chi Chi" headword scrolls into view — nowhere else on the site. Starts
// already visible with no animation until the observer confirms the browser
// supports it and motion is allowed, so there's never a flash of hidden text.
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
              opacity: revealed ? 1 : 0,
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
