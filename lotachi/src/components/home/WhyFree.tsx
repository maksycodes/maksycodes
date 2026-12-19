import Link from "next/link";
import { whyFree } from "@/content/home";
import { Container } from "../ui/Container";

// The short answer to "why would it be free?", directly under the hero, with
// a one-line photo reassurance. The four kinds of opportunity and the full
// photo and video explanation are one link away on /how-it-works.
export function WhyFree() {
  return (
    <section id={whyFree.id} aria-labelledby="why-free-heading" className="scroll-mt-20 border-t border-ink-100 bg-paper-muted">
      <Container className="grid gap-4 py-10 sm:py-12 lg:grid-cols-12 lg:gap-10">
        <h2 id="why-free-heading" className="font-serif text-3xl font-medium leading-tight text-ink-900 sm:text-4xl lg:col-span-4">
          {whyFree.heading}
        </h2>
        <div className="max-w-[60ch] lg:col-span-8">
          <p className="text-base text-ink-700 sm:text-lg">{whyFree.body.join(" ")}</p>
          <p className="mt-4 flex gap-2.5 text-sm text-ink-600">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mt-0.5 shrink-0 text-accent">
              <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M8 7.2v4M8 4.8v.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span>{whyFree.photoNote}</span>
          </p>
          <Link
            href={whyFree.link.href}
            className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent-dark underline decoration-accent-dark/40 underline-offset-4 hover:decoration-accent-dark"
          >
            {whyFree.link.label}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
