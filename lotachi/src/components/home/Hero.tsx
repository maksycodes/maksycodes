"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { hero } from "@/content/home";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";

const INSET_PHOTO_PARALLAX_MAX_PX = 24;

// Mobile-first: text (badge, headline, value prop, email capture) comes
// BEFORE the photo in document order, and the photo is capped at a modest
// height on small screens (not full-bleed), specifically so the headline,
// value proposition and primary CTA land within or just below the first
// viewport on a real phone, rather than requiring a scroll past a tall
// hero photo first. On desktop (sm+), the two sit side by side instead,
// with the badge overlaid on the photo.
export function Hero() {
  const insetPhotoRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);

  // Desktop-only parallax: the inset photo lags slightly behind the main
  // photo as the hero scrolls past, transform-only (no layout reads other
  // than the figure's own bounding rect) and capped at the brief's ~24px.
  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 640px)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || prefersReducedMotion) return;

    let ticking = false;

    function update() {
      ticking = false;
      const figure = figureRef.current;
      const insetPhoto = insetPhotoRef.current;
      if (!figure || !insetPhoto) return;

      const rect = figure.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const figureCenter = rect.top + rect.height / 2;
      const progress = Math.max(-1, Math.min(1, (viewportCenter - figureCenter) / window.innerHeight));
      insetPhoto.style.transform = `translateY(${(progress * INSET_PHOTO_PARALLAX_MAX_PX).toFixed(1)}px)`;
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section aria-label="Introduction">
      <Container className="grid gap-8 pb-6 pt-8 sm:grid-cols-2 sm:items-center sm:gap-10 sm:pt-12 lg:gap-16">
        <div>
          <p className="inline-flex items-center rounded-sm bg-ink-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-paper sm:hidden">
            {hero.badge}
          </p>
          <h1 className="mt-3 max-w-[18ch] font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-ink-900 sm:mt-0 sm:text-5xl lg:text-6xl">
            {hero.headlineLines.map((line, index) => (
              <span key={line} className={index === hero.headlineEmphasisIndex ? "italic text-accent" : undefined}>
                {line}
                {index < hero.headlineLines.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-[40ch] text-base text-ink-600 sm:text-lg">{hero.explainer}</p>

          {/* Links to the real early-access registration form, not the
              mailing list. The id is what StickyMobileJoinBar watches. */}
          <div id="hero-join-form" className="mt-6 flex flex-wrap gap-3">
            <LinkButton href={hero.ctaModel.href} variant="primary">
              {hero.ctaModel.label}
            </LinkButton>
            <LinkButton href={hero.secondary.href} variant="outline">
              {hero.secondary.label}
            </LinkButton>
          </div>
          <p className="mt-4 max-w-[42ch] text-sm text-ink-500">{hero.note}</p>
        </div>

        <div
          ref={figureRef}
          className="relative overflow-visible rounded-sm motion-safe:animate-rise-in [animation-delay:120ms]"
        >
          <div className="relative h-[280px] w-full overflow-hidden rounded-sm sm:h-[460px] lg:h-[620px]">
            <Image
              src={hero.photo.src}
              alt={hero.photo.alt}
              width={hero.photo.width}
              height={hero.photo.height}
              priority
              sizes="(min-width: 640px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>

          {/* The smaller portrait inset, layered over the main photo's
              bottom-left corner and overflowing slightly past its edge,
              desktop only; the compact mobile hero has no room for a second
              photo. */}
          <div
            ref={insetPhotoRef}
            className="absolute -bottom-6 -left-6 hidden w-28 overflow-hidden rounded-sm border-4 border-paper shadow-sm will-change-transform sm:block lg:w-36"
          >
            <Image
              src={hero.insetPhoto.src}
              alt={hero.insetPhoto.alt}
              width={hero.insetPhoto.width}
              height={hero.insetPhoto.height}
              sizes="140px"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>

          {/* Desktop-only badge, overlaid on the main photo's bottom-right
              corner: the compact mobile hero already shows the badge
              inline above the headline. */}
          <p className="absolute bottom-4 right-4 hidden rounded-sm bg-paper px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-ink-900 sm:inline-flex sm:items-center">
            {hero.badge}
          </p>
        </div>
      </Container>
    </section>
  );
}
