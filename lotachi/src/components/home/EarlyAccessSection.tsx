"use client";

import { finalCta, hero } from "@/content/home";
import { trackEvent } from "@/lib/analytics";
import { Container } from "../ui/Container";
import { LinkButton } from "../ui/Button";

export function EarlyAccessSection() {
  return (
    <section aria-label="Join early access" className="py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-6 rounded-[1.75rem] bg-ink-900 p-8 text-paper sm:p-10 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="max-w-[36ch]">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-paper sm:text-4xl">{finalCta.headline}</h2>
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
        </div>
      </Container>
    </section>
  );
}
