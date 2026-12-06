"use client";

import Image from "next/image";
import { hero } from "@/content/home";
import { trackEvent } from "@/lib/analytics";
import { Badge } from "../ui/Badge";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";

export function Hero() {
  return (
    <section aria-label="Introduction" className="border-b border-ink-100 py-14 sm:py-20">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="motion-safe:animate-rise-in">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-accent motion-safe:animate-dot-settle" />
              <Badge tone="accent">{hero.eyebrow}</Badge>
            </div>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-ink-900 sm:text-5xl lg:text-[3.25rem]">
              {hero.headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-[38ch] text-lg text-ink-600">{hero.explainer}</p>
            <p className="mt-3 max-w-[38ch] text-sm text-ink-500">{hero.note}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton
                href={hero.ctaModel.href}
                variant="accent"
                onClick={() => trackEvent("model_cta_clicked", { label: hero.ctaModel.label, placement: "hero" })}
              >
                {hero.ctaModel.label}
              </LinkButton>
              <LinkButton
                href={hero.ctaProvider.href}
                variant="outline"
                onClick={() => trackEvent("provider_cta_clicked", { label: hero.ctaProvider.label, placement: "hero" })}
              >
                {hero.ctaProvider.label}
              </LinkButton>
            </div>
            <a
              href={hero.ctaHowItWorks.href}
              className="mt-5 inline-block text-sm font-medium text-ink-500 underline-offset-4 hover:text-ink-900 hover:underline"
            >
              {hero.ctaHowItWorks.label} ↓
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl motion-safe:animate-rise-in [animation-delay:120ms]">
            <Image
              src={hero.photo.src}
              alt={hero.photo.alt}
              width={hero.photo.width}
              height={hero.photo.height}
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-[280px] w-full object-cover sm:h-[360px] md:h-[420px] lg:h-[480px]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
