import Image from "next/image";
import Link from "next/link";
import { founderHome } from "@/content/home";
import { Container } from "../ui/Container";

// A compact link into the founder's story, so a first-time visitor can see
// who is behind LOTACHI without leaving the homepage journey.
export function FounderStrip() {
  return (
    <section aria-labelledby="founder-strip-heading" className="border-t border-ink-100">
      <Container className="grid items-center gap-6 py-10 sm:grid-cols-[auto,1fr] sm:gap-10 sm:py-14">
        <div className="relative h-28 w-28 overflow-hidden rounded-full sm:h-36 sm:w-36">
          <Image src={founderHome.photo.src} alt={founderHome.photo.alt} fill sizes="144px" className="object-cover" />
        </div>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark">{founderHome.eyebrow}</p>
          <h2 id="founder-strip-heading" className="mt-2 font-serif text-2xl font-medium italic leading-snug text-ink-900 sm:text-3xl">
            {founderHome.heading}
          </h2>
          <p className="mt-3 text-ink-600">{founderHome.body}</p>
          <Link
            href={founderHome.cta.href}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-medium text-accent-dark underline underline-offset-4 hover:text-ink-900"
          >
            {founderHome.cta.label}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
