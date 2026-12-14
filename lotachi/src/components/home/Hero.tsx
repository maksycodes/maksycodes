"use client";

import Image from "next/image";
import { hero } from "@/content/home";
import { trackEvent } from "@/lib/analytics";
import { EmailCaptureForm } from "../EmailCaptureForm";
import { Container } from "../ui/Container";
import { LinkButton } from "../ui/Button";

// Mobile-first: text (badge, headline, value prop, email capture) comes
// BEFORE the photo in document order, and the photo is capped at a modest
// height on small screens — not full-bleed — specifically so the headline,
// value proposition and primary CTA land within or just below the first
// viewport on a real phone, rather than requiring a scroll past a tall
// hero photo first. On desktop (sm+), the two sit side by side instead,
// with the badge overlaid on the photo.
export function Hero() {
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

          <div className="mt-6 max-w-sm">
            <EmailCaptureForm
              source="hero_email_capture"
              emailLabel={hero.emailLabel}
              emailPlaceholder={hero.emailPlaceholder}
              submitLabel={hero.ctaJoin.label}
              variant="light"
              idPrefix="hero"
            />
          </div>
          <p className="mt-4 max-w-[42ch] text-sm text-ink-500">{hero.note}</p>

          <LinkButton
            href={hero.ctaProvider.href}
            variant="outline"
            onClick={() => trackEvent("provider_cta_clicked", { label: hero.ctaProvider.label, placement: "hero" })}
            className="mt-5"
          >
            {hero.ctaProvider.label} →
          </LinkButton>
        </div>

        <div className="relative overflow-hidden rounded-sm motion-safe:animate-rise-in [animation-delay:120ms]">
          <Image
            src={hero.photo.src}
            alt={hero.photo.alt}
            width={hero.photo.width}
            height={hero.photo.height}
            priority
            sizes="(min-width: 640px) 50vw, 100vw"
            className="h-[280px] w-full object-cover sm:h-[460px] lg:h-[620px]"
          />
          <p className="absolute bottom-4 left-4 hidden rounded-sm bg-paper px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-ink-900 sm:inline-flex sm:items-center">
            {hero.badge}
          </p>
        </div>
      </Container>
    </section>
  );
}
