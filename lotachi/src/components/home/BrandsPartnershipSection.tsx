"use client";

import Link from "next/link";
import { brandsTeaser } from "@/content/home";
import { trackEvent } from "@/lib/analytics";
import { Container } from "../ui/Container";

export function BrandsPartnershipSection() {
  return (
    <section aria-label="Professional brand partnerships" className="border-b border-ink-100 py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-6 rounded-[1.5rem] bg-ink-900 p-8 text-paper sm:p-10 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="max-w-[48ch]">
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">{brandsTeaser.eyebrow}</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-paper sm:text-3xl">{brandsTeaser.heading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-100">{brandsTeaser.body}</p>
          </div>
          <Link
            href={brandsTeaser.cta.href}
            onClick={() => trackEvent("provider_cta_clicked", { label: brandsTeaser.cta.label, placement: "brands_teaser" })}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center justify-center rounded-full border border-paper px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-paper hover:text-ink-900"
          >
            {brandsTeaser.cta.label} →
          </Link>
        </div>
      </Container>
    </section>
  );
}
