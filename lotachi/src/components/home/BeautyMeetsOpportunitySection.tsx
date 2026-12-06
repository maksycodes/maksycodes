"use client";

import Image from "next/image";
import Link from "next/link";
import { beautyMeetsOpportunity } from "@/content/home";
import { trackEvent } from "@/lib/analytics";
import { Section } from "../ui/Section";

export function BeautyMeetsOpportunitySection() {
  const { chiChis, providers } = beautyMeetsOpportunity;

  return (
    <Section ariaLabel="Beauty meets opportunity" className="border-b border-ink-100">
      <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
        {beautyMeetsOpportunity.heading}
      </h2>

      <div className="mt-8 flex flex-col gap-4 md:flex-row">
        <div className="flex-1 overflow-hidden rounded-[1.25rem] bg-white shadow-sm">
          <Image
            src={chiChis.image.src}
            alt={chiChis.image.alt}
            width={chiChis.image.width}
            height={chiChis.image.height}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-48 w-full object-cover sm:h-56 md:h-72"
          />
          <div className="p-6">
            <h3 className="font-serif text-xl font-semibold text-ink-900">{chiChis.title}</h3>
            <p className="mt-1 text-sm text-ink-500">{chiChis.body}</p>
            <Link
              href={chiChis.cta.href}
              onClick={() => trackEvent("model_cta_clicked", { label: chiChis.cta.label, placement: "beauty_meets_opportunity" })}
              className="mt-3 inline-block text-sm font-semibold text-accent-dark hover:underline"
            >
              {chiChis.cta.label} →
            </Link>
          </div>
        </div>

        <div className="flex-1 overflow-hidden rounded-[1.25rem] bg-white shadow-sm">
          {/* No real photo of a training/provider-education scene was found
              after several search passes, so this panel uses a tasteful
              CSS-only texture over the ink background instead of a stock
              substitute, matching the approved mockup's treatment. */}
          <div
            aria-hidden="true"
            className="flex h-48 items-center justify-center bg-ink-900 text-center sm:h-56 md:h-72"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, rgba(250,245,236,0.05) 0px, rgba(250,245,236,0.05) 1px, transparent 1px, transparent 14px)",
            }}
          >
            <span className="font-serif text-xl font-semibold text-paper">{providers.title}</span>
          </div>
          <div className="p-6">
            <h3 className="sr-only">{providers.title}</h3>
            <p className="text-sm text-ink-500">{providers.body}</p>
            <Link
              href={providers.cta.href}
              onClick={() => trackEvent("provider_cta_clicked", { label: providers.cta.label, placement: "beauty_meets_opportunity" })}
              className="mt-3 inline-block text-sm font-semibold text-accent-dark hover:underline"
            >
              {providers.cta.label} →
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
