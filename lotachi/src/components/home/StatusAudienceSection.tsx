"use client";

import Image from "next/image";
import Link from "next/link";
import { whereWeAreToday, beautyMeetsOpportunity } from "@/content/home";
import { trackEvent } from "@/lib/analytics";
import { Container } from "../ui/Container";
import { SignupCounter } from "./SignupCounter";

// A compact, two-up audience split rather than two stacked full-bleed
// panels: same photos and destinations, half the vertical space. The
// caption sits on a solid panel (not a gradient) so it stays legible
// against any photo.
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
      className="group relative flex h-56 flex-col justify-end overflow-hidden sm:h-72"
    >
      <Image
        src={audience.image.src}
        alt={audience.image.alt}
        width={audience.image.width}
        height={audience.image.height}
        sizes="(min-width: 640px) 50vw, 100vw"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
      />
      <div className="relative bg-sky-ink/90 px-4 py-3 text-paper sm:px-5 sm:py-4">
        <h3 className="font-serif text-base font-medium leading-tight sm:text-lg">{audience.title}</h3>
        <span className="mt-1 inline-block text-xs font-semibold text-sky underline-offset-4 group-hover:underline sm:text-sm">
          {audience.cta.label} →
        </span>
      </div>
    </Link>
  );
}

export function StatusAudienceSection() {
  return (
    // Hidden on mobile: the worldwide checklist/counter and the audience
    // split are reachable from the mobile nav (For Chi Chis, For
    // Providers) — the mobile homepage goes straight from examples to
    // the footer.
    <section aria-label="Where we are, and who LOTACHI is for" className="hidden sm:block">
      <Container className="py-14 sm:py-20">
        <div className="max-w-[60ch]">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">{whereWeAreToday.heading}</h2>
          <p className="mt-4 text-base text-ink-600 sm:text-lg">{whereWeAreToday.body}</p>

          <ul className="mt-6 flex flex-col gap-2">
            {whereWeAreToday.checklist.map((item) => (
              <li key={item} className="flex items-baseline gap-2 text-sm text-ink-700">
                <span aria-hidden="true" className="text-accent-dark">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <SignupCounter />
          </div>
          <p className="mt-2 text-xs text-ink-400">{whereWeAreToday.disclosure}</p>
        </div>
      </Container>

      <div className="bg-sky py-12 text-sky-ink sm:py-16">
        <Container>
          <h2 className="max-w-[17ch] font-serif text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
            {beautyMeetsOpportunity.heading}
          </h2>
          <p className="mt-3 max-w-[40ch] text-sm leading-relaxed sm:text-base">{beautyMeetsOpportunity.subheading}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <AudiencePanel audience={beautyMeetsOpportunity.chiChis} placement="status_audience_chi_chis" />
            <AudiencePanel audience={beautyMeetsOpportunity.providers} placement="status_audience_providers" />
          </div>
        </Container>
      </div>
    </section>
  );
}
