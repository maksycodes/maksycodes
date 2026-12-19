import Image from "next/image";
import { opportunityTypes } from "@/content/home";
import { Container } from "../ui/Container";

// Directly under the hero: why a treatment would be free or discounted,
// shown through four photo examples rather than a long explanation
// (first-time visitor feedback, 19 Dec).
export function OpportunityTypes() {
  return (
    <section id={opportunityTypes.id} aria-labelledby="why-free-heading" className="scroll-mt-24 border-t border-ink-100 bg-paper-muted">
      <Container className="py-12 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark">{opportunityTypes.eyebrow}</p>
          <h2 id="why-free-heading" className="mt-3 font-serif text-3xl font-medium leading-tight text-ink-900 sm:text-4xl">
            {opportunityTypes.heading}
          </h2>
          <p className="mt-4 text-base text-ink-600 sm:text-lg">{opportunityTypes.intro}</p>
        </div>

        {/* Understated information panel: explains photos and video before
            the cards, so each card's purpose line reads on its own. */}
        <aside
          aria-labelledby="media-panel-heading"
          className="mt-8 max-w-3xl border-l-2 border-accent bg-paper px-5 py-5 sm:px-6"
        >
          <h3 id="media-panel-heading" className="flex items-center gap-2 text-sm font-semibold text-ink-900">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-accent">
              <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M8 7.2v4M8 4.8v.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {opportunityTypes.mediaPanel.heading}
          </h3>
          <p className="mt-2 text-sm text-ink-700">{opportunityTypes.mediaPanel.body}</p>
          <ul className="mt-3 flex flex-col gap-1.5 text-sm text-ink-700">
            {opportunityTypes.mediaPanel.points.map((point) => (
              <li key={point} className="flex gap-2">
                <span aria-hidden="true" className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                {point}
              </li>
            ))}
          </ul>
        </aside>

        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 lg:grid-cols-4">
          {opportunityTypes.items.map((item) => (
            <li key={item.label}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-3 font-serif text-lg font-medium leading-snug text-ink-900 sm:text-xl">{item.label}</h3>
              <p className="mt-1 text-sm text-ink-600">{item.body}</p>
              <p className="mt-3 border-t border-ink-900/10 pt-2 text-xs text-ink-600">
                <span className="font-semibold uppercase tracking-[0.08em] text-ink-700">{opportunityTypes.mediaLabel}: </span>
                {item.media}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-3xl border-t border-ink-900/15 pt-5 text-sm text-ink-500">{opportunityTypes.status}</p>
      </Container>
    </section>
  );
}
