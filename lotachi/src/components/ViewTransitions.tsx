"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

let resolveTransition: (() => void) | null = null;

function startPageTransition(run: () => void) {
  const prefersReducedMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || typeof document.startViewTransition !== "function") {
    run();
    return;
  }

  document.startViewTransition(() => {
    run();
    // The DOM hasn't updated yet when this callback runs — Next's route
    // change is an async React re-render. Returning this promise keeps the
    // transition's "after" snapshot pending until the component below
    // confirms a commit actually happened, instead of capturing a stale frame.
    return new Promise<void>((resolve) => {
      resolveTransition = resolve;
    });
  });
}

// Next.js 14's App Router has no built-in View Transitions integration (that
// landed later, behind an experimental flag), so this wires the browser API
// up directly: one delegated click listener covers every ordinary internal
// link sitewide — header, footer, in-page CTAs — rather than requiring each
// of them to be swapped for a custom Link. Falls back to a plain navigation
// wherever the API is unsupported or the visitor prefers reduced motion.
export function ViewTransitions() {
  const router = useRouter();

  useEffect(() => {
    if (resolveTransition) {
      resolveTransition();
      resolveTransition = null;
    }
  });

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as HTMLElement | null)?.closest?.("a[href]");
      if (!anchor || !(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      // Same-page hash link (e.g. "/#explore" while already on "/") —
      // leave it to native in-page scrolling, not a route transition.
      if (url.pathname === window.location.pathname && url.hash) return;

      event.preventDefault();
      startPageTransition(() => router.push(`${url.pathname}${url.search}${url.hash}`));
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [router]);

  return null;
}
