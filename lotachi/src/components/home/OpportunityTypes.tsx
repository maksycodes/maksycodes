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
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink-500">{item.photos}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 max-w-3xl border-t border-ink-900/15 pt-5">
          <p className="text-sm text-ink-700">{opportunityTypes.photoNote}</p>
          <p className="mt-2 text-sm text-ink-500">{opportunityTypes.status}</p>
        </div>
      </Container>
    </section>
  );
}
