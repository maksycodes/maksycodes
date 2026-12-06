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
      <p className="mt-2 max-w-xl text-ink-600">{beautyMeetsOpportunity.subheading}</p>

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
          <Image
            src={providers.image.src}
            alt={providers.image.alt}
            width={providers.image.width}
            height={providers.image.height}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-48 w-full object-cover sm:h-56 md:h-72"
          />
          <div className="p-6">
            <h3 className="font-serif text-xl font-semibold text-ink-900">{providers.title}</h3>
            <p className="mt-1 text-sm text-ink-500">{providers.body}</p>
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
