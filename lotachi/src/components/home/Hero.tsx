"use client";

import Image from "next/image";
import { hero } from "@/content/home";
import { trackEvent } from "@/lib/analytics";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";

// Editorial composition: a left-aligned text block followed by full-bleed
// photography, not a side-by-side text/image grid — the photo is left to
// carry the emotional register rather than sitting as an equal-weight
// column next to the copy.
export function Hero() {
  return (
    <section aria-label="Introduction">
      <Container className="pb-6 pt-10 sm:pt-14">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-accent-dark">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          {hero.eyebrow}
        </p>
        <h1 className="mt-3 max-w-[18ch] font-serif text-[2.75rem] font-medium leading-[1.04] tracking-tight text-ink-900 sm:text-6xl lg:text-7xl">
          {hero.headlineLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-5 max-w-[36ch] text-base text-ink-600 sm:text-lg">{hero.explainer}</p>
        <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <LinkButton
            href={hero.ctaModel.href}
            variant="primary"
            onClick={() => trackEvent("model_cta_clicked", { label: hero.ctaModel.label, placement: "hero" })}
          >
            {hero.ctaModel.label}
          </LinkButton>
          <a
            href={hero.ctaProvider.href}
            onClick={() => trackEvent("provider_cta_clicked", { label: hero.ctaProvider.label, placement: "hero" })}
            className="text-sm font-semibold text-ink-900 underline-offset-4 hover:underline"
          >
            {hero.ctaProvider.label} →
          </a>
        </div>
        <p className="mt-5 max-w-[42ch] text-sm text-ink-500">{hero.note}</p>
      </Container>

      <div className="motion-safe:animate-rise-in [animation-delay:120ms]">
        <Image
          src={hero.photo.src}
          alt={hero.photo.alt}
          width={hero.photo.width}
          height={hero.photo.height}
          priority
          sizes="100vw"
          className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[640px]"
        />
      </div>
    </section>
  );
}
