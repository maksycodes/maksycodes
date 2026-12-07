"use client";

import Image from "next/image";
import Link from "next/link";
import { whereWeAreToday, beautyMeetsOpportunity } from "@/content/home";
import { trackEvent } from "@/lib/analytics";
import { Container } from "../ui/Container";
import { SignupCounter } from "./SignupCounter";

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark">
      <circle cx="8" cy="8" r="7.25" stroke="currentColor" strokeWidth="1.25" />
      <path d="M5 8.2 7.1 10.3 11.2 5.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Full-bleed photo panels rather than small boxed cards: the photo carries
// most of the panel, with left-aligned text overlaid at the bottom.
function AudiencePanel({
  audience,
  placement,
}: {
  audience: typeof beautyMeetsOpportunity.chiChis;
  placement: string;
}) {
  return (
    <Link
      href={audience.cta.href}
      onClick={() => trackEvent("provider_cta_clicked", { label: audience.cta.label, placement })}
      className="group relative flex h-[26rem] flex-1 flex-col justify-end overflow-hidden rounded-[1.25rem] sm:h-[32rem]"
    >
      <Image
        src={audience.image.src}
        alt={audience.image.alt}
        width={audience.image.width}
        height={audience.image.height}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent" />
      <div className="relative p-6 text-paper sm:p-8">
        <h3 className="font-serif text-2xl font-semibold sm:text-3xl">{audience.title}</h3>
        <p className="mt-1 max-w-[32ch] text-sm text-ink-100">{audience.body}</p>
        <span className="mt-3 inline-block text-sm font-semibold underline-offset-4 group-hover:underline">
          {audience.cta.label} →
        </span>
      </div>
    </Link>
  );
}

export function StatusAudienceSection() {
  return (
    <section aria-label="Where we are, and who LOTACHI is for" className="border-b border-ink-100 py-14 sm:py-20">
      <Container>
        <div className="max-w-[60ch]">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            {whereWeAreToday.heading}
          </h2>
          <p className="mt-4 text-lg text-ink-600">{whereWeAreToday.body}</p>

          <ul className="mt-6 flex flex-col gap-2">
            {whereWeAreToday.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink-700">
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <SignupCounter />
          </div>
          <p className="mt-2 text-xs text-ink-400">{whereWeAreToday.disclosure}</p>
        </div>

        <p className="mt-12 max-w-[52ch] text-ink-600">{beautyMeetsOpportunity.subheading}</p>
        <div className="mt-4 flex flex-col gap-4 md:flex-row">
          <AudiencePanel audience={beautyMeetsOpportunity.chiChis} placement="status_audience_chi_chis" />
          <AudiencePanel audience={beautyMeetsOpportunity.providers} placement="status_audience_providers" />
        </div>
      </Container>
    </section>
  );
}
