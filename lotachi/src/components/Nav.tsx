"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, siteConfig } from "@/content/global";
import { LinkButton } from "./ui/Button";
import { Container } from "./ui/Container";
import { trackEvent } from "@/lib/analytics";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shrunk, setShrunk] = useState(false);
  const [activeHash, setActiveHash] = useState<string | null>(null);
  // Which desktop menu ("For Businesses" or "About us") is open, if any.
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menusRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const menus = [
    { id: "business-menu", ...nav.businessMenu },
    { id: "about-menu", ...nav.aboutMenu },
  ];

  // Menus close on route change, Escape and a click outside them.
  useEffect(() => {
    setOpenMenu(null);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!openMenu) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        const id = openMenu;
        setOpenMenu(null);
        menusRef.current?.querySelector<HTMLButtonElement>(`button[aria-controls="${id}"]`)?.focus();
      }
    }
    function handleClick(event: MouseEvent) {
      if (!menusRef.current?.contains(event.target as Node)) setOpenMenu(null);
    }
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [openMenu]);

  // A shadow that appears once the page has actually scrolled: a small,
  // continuous cue distinguishing "at the top" from "scrolled", rather
  // than a permanent shadow that means nothing. The header also shrinks
  // slightly (smaller logo and height) past 80px, same listener.
  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 8);
      setShrunk(window.scrollY > 80);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tells other components (the sticky mobile join bar) when the mobile
  // menu opens or closes, without them needing to lift this state.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("lotachi:menu-toggle", { detail: { open } }));
  }, [open]);

  // Underlines the nav item for the homepage section currently in view;
  // only "Discover" (/#explore) actually points at a homepage anchor today,
  // so this only ever activates for that link, but it's written generically
  // off nav.links rather than hardcoded to it.
  useEffect(() => {
    if (pathname !== "/") {
      setActiveHash(null);
      return;
    }
    const hashLinks = nav.links.filter((link) => link.href.startsWith("/#"));
    const sections = hashLinks
      .map((link) => document.getElementById(link.href.slice(2)))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        setActiveHash(visible ? `/#${visible.target.id}` : null);
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`sticky top-0 z-40 border-b border-ink-100 bg-paper/95 transition-[box-shadow,height] duration-300 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <Container className={`flex items-center justify-between gap-4 transition-[height] duration-300 ${shrunk ? "h-14 sm:h-16" : "h-16 sm:h-20"}`}>
        <Link href="/" aria-label={siteConfig.name} className="flex shrink-0 items-center">
          <Image
            src="/brand/lotachi-horizontal-colour.png"
            alt={siteConfig.name}
            width={1350}
            height={320}
            sizes="160px"
            priority
            className={`w-auto transition-[height] duration-300 ${shrunk ? "h-6 sm:h-7" : "h-8 sm:h-9"}`}
          />
        </Link>

        <nav aria-label="Primary" className="hidden shrink-0 items-center gap-6 lg:flex">
          {nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => trackEvent("nav_click", { label: link.label })}
              className={`whitespace-nowrap border-b-2 pb-0.5 text-sm font-medium transition-colors ${
                activeHash === link.href ? "border-ink-900 text-ink-900" : "border-transparent text-ink-700 hover:text-ink-900"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div ref={menusRef} className="flex items-center gap-6">
            {menus.map((menu) => {
              const isOpen = openMenu === menu.id;
              const isActive = menu.items.some((item) => pathname?.startsWith(item.href));
              return (
                <div key={menu.id} className="relative flex">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={menu.id}
                    onClick={() => setOpenMenu(isOpen ? null : menu.id)}
                    className={`inline-flex items-center gap-1 whitespace-nowrap border-b-2 pb-0.5 text-sm font-medium transition-colors ${
                      isActive ? "border-ink-900 text-ink-900" : "border-transparent text-ink-700 hover:text-ink-900"
                    }`}
                  >
                    {menu.label}
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                      className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                    >
                      <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                  {isOpen && (
                    <div
                      id={menu.id}
                      className="absolute right-0 top-full z-50 mt-4 w-[22rem] border-t-2 border-accent bg-paper p-2 ring-1 ring-ink-100"
                    >
                      <ul>
                        {menu.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => {
                                setOpenMenu(null);
                                trackEvent("nav_click", { label: item.label, group: menu.label });
                              }}
                              className="group flex items-start justify-between gap-4 rounded-[2px] p-3 hover:bg-paper-muted focus-visible:bg-paper-muted"
                            >
                              <span>
                                <span className="block font-serif text-lg font-medium text-ink-900">{item.label}</span>
                                <span className="mt-0.5 block text-sm text-ink-600">{item.body}</span>
                              </span>
                              <span aria-hidden="true" className="mt-1 text-accent transition-transform group-hover:translate-x-1">
                                →
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        <div className="hidden shrink-0 lg:flex">
          <LinkButton
            href={nav.ctaJoin.href}
            variant="accent"
            className="whitespace-nowrap px-4 py-2.5"
            onClick={() => trackEvent("model_cta_clicked", { label: nav.ctaJoin.label, placement: "nav" })}
          >
            {nav.ctaJoin.label}
          </LinkButton>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-900 lg:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </Container>

      {open && (
        // Full panel in ink-900 (the same colour-block treatment used
        // across the page) with large serif links: mobile navigation gets
        // the same visual care as the homepage, not a plain dropdown list.
        <div id="mobile-menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto bg-ink-900 text-paper lg:hidden">
          <Container className="flex flex-col gap-8 py-8">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {nav.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center font-serif text-2xl font-medium text-paper hover:text-blush"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            {menus.map((menu) => (
              <div key={menu.id} className="border-t border-ink-700 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blush">{menu.label}</p>
                <ul className="mt-3 flex flex-col gap-1">
                  {menu.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} onClick={() => setOpen(false)} className="block py-2 text-paper hover:text-blush">
                        <span className="block font-serif text-xl font-medium">{item.label}</span>
                        <span className="block text-sm text-ink-200">{item.body}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex flex-col gap-3 border-t border-ink-700 pt-6">
              <LinkButton
                href={nav.ctaJoin.href}
                variant="inverse"
                onClick={() => {
                  setOpen(false);
                  trackEvent("model_cta_clicked", { label: nav.ctaJoin.label, placement: "nav_mobile" });
                }}
              >
                {nav.ctaJoin.label}
              </LinkButton>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
