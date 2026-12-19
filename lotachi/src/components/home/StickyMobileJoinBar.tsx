"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ctas } from "@/content/global";

// A slim bottom bar, under 720px only, that appears once the hero's join
// buttons have scrolled out of view, nudging a visitor back to joining
// without following them with anything more insistent. Hidden again once
// the join band (the bottom-of-page CTA, which has its own email form) is
// on screen, once someone has actually signed up anywhere on the page, or
// while the mobile nav menu is open. "Signed up" and "menu open" are
// reported by other components via window events rather than lifted state,
// since this bar has no other reason to share a parent with either.
export function StickyMobileJoinBar() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [joinBandVisible, setJoinBandVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [signedUp, setSignedUp] = useState(false);

  useEffect(() => {
    const heroForm = document.getElementById("hero-join-form");
    const joinBand = document.getElementById("join-band");
    const observers: IntersectionObserver[] = [];

    if (heroForm) {
      const heroObserver = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting));
      heroObserver.observe(heroForm);
      observers.push(heroObserver);
    }
    if (joinBand) {
      const joinObserver = new IntersectionObserver(([entry]) => setJoinBandVisible(entry.isIntersecting));
      joinObserver.observe(joinBand);
      observers.push(joinObserver);
    }

    function handleSignup() {
      setSignedUp(true);
    }
    function handleMenuToggle(e: Event) {
      setMenuOpen((e as CustomEvent<{ open: boolean }>).detail.open);
    }
    window.addEventListener("lotachi:signup-success", handleSignup);
    window.addEventListener("lotachi:menu-toggle", handleMenuToggle);

    return () => {
      observers.forEach((observer) => observer.disconnect());
      window.removeEventListener("lotachi:signup-success", handleSignup);
      window.removeEventListener("lotachi:menu-toggle", handleMenuToggle);
    };
  }, []);

  const show = !heroVisible && !joinBandVisible && !signedUp && !menuOpen;

  // Floating controls (the cookie-choices button) read this to sit above
  // the bar instead of covering its button.
  useEffect(() => {
    const root = document.documentElement;
    if (show) root.dataset.stickyBar = "on";
    else delete root.dataset.stickyBar;
    return () => {
      delete root.dataset.stickyBar;
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 hidden border-t border-ink-100 bg-paper px-4 py-3 max-[719px]:flex"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex w-full items-center justify-between gap-3">
        <p className="text-sm font-medium text-ink-900">Free to register</p>
        <Link
          href={ctas.chiChi.href}
          className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-accent px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent-dark"
        >
          {ctas.chiChi.label}
        </Link>
      </div>
    </div>
  );
}
