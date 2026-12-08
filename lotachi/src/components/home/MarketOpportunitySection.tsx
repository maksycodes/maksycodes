import Image from "next/image";
import Link from "next/link";
import { marketOpportunity, opportunityDiscovery, exampleOpportunities } from "@/content/home";
import { Container } from "../ui/Container";
import { SwipeableOpportunities } from "./SwipeableOpportunities";
import { ScrollRevealText } from "./ScrollRevealText";

// A photo-led preview card: leads with the photo and a short meta line, and
// discloses the same real transparency fields on demand via a native
// <details>/<summary> so nothing here is decorative or a dead end.
// Borderless and unshadowed, per the editorial direction — the grid itself
// does the organising, not card chrome.
function ListingCard({ item }: { item: (typeof opportunityDiscovery.items)[number] }) {
  const opportunity = exampleOpportunities.find((entry) => entry.id === item.opportunityId);
  if (!opportunity) return null;

  return (
    <div className="flex flex-col">
      <Image
        src={item.image.src}
        alt={item.image.alt}
        width={item.image.width}
        height={item.image.height}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="h-56 w-full object-cover sm:h-64"
      />
      <div className="flex flex-1 flex-col gap-1 pt-3">
        <div className="flex min-h-[6.5rem] flex-col gap-1">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.04em] text-accent-dark">Illustrative</p>
          <h3 className="line-clamp-2 font-serif text-base font-medium leading-snug text-ink-900">{opportunity.title}</h3>
          <p className="text-xs text-ink-500">
            {opportunity.category} · {opportunity.location}
          </p>
        </div>
        <span className="mt-1 font-serif text-lg font-semibold text-ink-900">{opportunity.modelPrice}</span>
        <details className="group mt-2">
          <summary className="cursor-pointer list-none text-xs font-semibold text-ink-700 [&::-webkit-details-marker]:hidden">
            View details{" "}
            <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-90">
              →
            </span>
          </summary>
          <div className="mt-4 flex flex-col gap-3 border-t border-ink-100 pt-4 text-sm text-ink-600 motion-safe:group-open:animate-rise-in">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-400">Who performs it</h4>
              <p className="mt-1">{opportunity.performedBy}</p>
              <p className="mt-1 text-ink-500">{opportunity.supervision}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-400">Eligibility</h4>
              <ul className="mt-1 flex flex-col gap-1">
                {opportunity.eligibility.map((rule) => (
                  <li key={rule} className="flex gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-400" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-400">Aftercare</h4>
              <p className="mt-1">
                {opportunity.aftercareProvided
                  ? "Written aftercare from the provider is attached once your booking is complete, along with how to contact them afterwards."
                  : "No specific aftercare applies to this opportunity."}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-400">Cancellations</h4>
              <p className="mt-1">{opportunity.cancellationPolicy}</p>
            </div>
          </div>
        </details>
      </div>
    </div>
  );
}

// Examples lead, then the supply statement — showing what people could find
// sooner, with the "we found 129 spaces in 8 days" evidence following as
// context for why LOTACHI exists, rather than gating the examples behind it.
export function MarketOpportunitySection() {
  return (
    <section aria-label="Example opportunities, and the market behind them">
      <Container className="py-14 sm:py-20">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">{opportunityDiscovery.heading}</h2>
          <Link href={opportunityDiscovery.moreLink.href} className="shrink-0 whitespace-nowrap text-sm font-semibold text-ink-900 underline-offset-4 hover:underline">
            {opportunityDiscovery.moreLink.label} →
          </Link>
        </div>
        {/* Mobile: a swipeable card deck. sm and up: the borderless grid. */}
        <div className="mt-6 sm:hidden">
          <SwipeableOpportunities />
        </div>
        <div className="mt-6 hidden sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
          {opportunityDiscovery.items.map((item) => (
            <ListingCard key={item.opportunityId} item={item} />
          ))}
        </div>
        <Link
          href={opportunityDiscovery.standardsLink.href}
          className="mt-6 inline-block text-sm font-semibold text-ink-900 underline-offset-4 hover:underline"
        >
          {opportunityDiscovery.standardsLink.label} →
        </Link>
      </Container>

      {/* Hidden on mobile: the supply-statement context stays on desktop
          only — the mobile homepage goes straight from examples to the
          footer, with the rest reachable via the mobile nav. */}
      <div className="hidden bg-ink-900 py-14 text-paper sm:block sm:py-20">
        <Container className="flex flex-col gap-6">
          <h2 className="max-w-[22ch] font-serif text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
            {marketOpportunity.heading}
          </h2>
          <p className="max-w-[52ch] text-sm leading-relaxed text-ink-100 sm:text-base">{marketOpportunity.intro}</p>
          <ScrollRevealText
            text={marketOpportunity.statement}
            className="my-4 max-w-[22ch] font-serif text-3xl font-medium italic leading-[1.15] text-paper sm:text-5xl lg:text-6xl"
          />
          <p className="max-w-[60ch] text-xs text-ink-400">{marketOpportunity.sourceNote}</p>
        </Container>
      </div>
    </section>
  );
}
