"use client";

import Image from "next/image";
import { founderHome, finalCta, hero } from "@/content/home";
import { trackEvent } from "@/lib/analytics";
import { Container } from "../ui/Container";
import { LinkButton } from "../ui/Button";

export function ClosingSection() {
  return (
    // Hidden on mobile: founder story (About) and the final CTA are
    // reachable from the mobile nav — the hero already carries the
    // primary CTAs, so nothing is lost, just not repeated on a short
    // mobile homepage.
    <section aria-label="Who we are, and join early access" className="hidden sm:block">
      <Container className="py-14 sm:py-20">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <Image
            src={founderHome.photo.src}
            alt={founderHome.photo.alt}
            width={200}
            height={200}
            className="h-32 w-32 shrink-0 rounded-full object-cover sm:h-40 sm:w-40"
          />
          <div className="flex flex-col items-start gap-3">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">{founderHome.heading}</h2>
            <div className="flex flex-col gap-3 text-ink-600">
              {founderHome.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <a
                href={founderHome.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("social_link_clicked", { platform: "linkedin", placement: "closing_section" })}
                className="text-sm font-medium text-ink-500 underline-offset-4 hover:text-ink-900 hover:underline"
              >
                LinkedIn ↗
              </a>
              <a
                href={founderHome.cta.href}
                onClick={() => trackEvent("about_cta_clicked", { label: founderHome.cta.label, placement: "closing_section" })}
                className="text-sm font-semibold text-accent-dark hover:underline"
              >
                {founderHome.cta.label} →
              </a>
            </div>
          </div>
        </div>
      </Container>

      {/* Full-bleed, square-edged — matches the other colour blocks on the
          page rather than floating as a rounded card. */}
      <div className="bg-ink-900 py-12 text-paper sm:py-16">
        <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="max-w-[36ch]">
            <h2 className="font-serif text-3xl font-medium leading-tight text-paper sm:text-4xl">{finalCta.headline}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-100">{finalCta.disclosure}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
            <LinkButton
              href={hero.ctaModel.href}
              variant="inverse"
              onClick={() => trackEvent("model_cta_clicked", { label: hero.ctaModel.label, placement: "final_cta" })}
            >
              {hero.ctaModel.label}
            </LinkButton>
            <LinkButton
              href={hero.ctaProvider.href}
              variant="outline-inverse"
              onClick={() => trackEvent("provider_cta_clicked", { label: hero.ctaProvider.label, placement: "final_cta" })}
            >
              {hero.ctaProvider.label}
            </LinkButton>
          </div>
        </Container>
      </div>
    </section>
  );
}
