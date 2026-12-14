import Image from "next/image";
import Link from "next/link";
import { marketOpportunity, opportunityDiscovery, exampleOpportunities } from "@/content/home";
import { Container } from "../ui/Container";
import { OpportunityCarousel } from "./OpportunityCarousel";

// A photo-led preview card: EXAMPLE badge and MODEL PRICE tag sit on the
// photo itself, then performed-by/supervision show directly beneath —
// no expand/collapse, since the card's whole point is showing the
// transparency fields upfront rather than hiding them behind a toggle.
// Borderless and unshadowed, per the editorial direction.
function ListingCard({ item }: { item: (typeof opportunityDiscovery.items)[number] }) {
  const opportunity = exampleOpportunities.find((entry) => entry.id === item.opportunityId);
  if (!opportunity) return null;

  return (
    <div className="flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <p className="absolute left-3 top-3 bg-paper px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.06em] text-ink-900">
          {opportunityDiscovery.cardBadge}
        </p>
        <div className="absolute bottom-3 right-3 bg-ink-900 px-3 py-1.5 text-right text-paper">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.08em]">{opportunityDiscovery.priceLabel}</p>
          <p className="font-serif text-xl leading-tight">{opportunity.modelPrice}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 pt-3">
        <p className="text-xs font-semibold uppercase tracking-[0.04em] text-accent-dark">
          {opportunity.category} · {opportunity.location}
        </p>
        <h3 className="line-clamp-2 font-serif text-base font-medium leading-snug text-ink-900">{opportunity.title}</h3>
        <div className="mt-2 flex flex-col gap-1.5 border-t border-ink-100 pt-2 text-sm">
          <p>
            <span className="text-ink-500">Performed by </span>
            <span className="text-ink-900">{opportunity.performedBy}</span>
          </p>
          <p>
            <span className="text-ink-500">Supervision </span>
            <span className="text-ink-900">{opportunity.supervision}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// Examples lead, then the supply statement — showing what people could find
// sooner, with the "we found 129 spaces in 8 days" evidence following as
// context for why LOTACHI exists, rather than gating the examples behind it.
export function MarketOpportunitySection() {
  return (
    <section aria-label="Example opportunities, and the market behind them" className="border-t border-ink-100">
      <Container className="py-10 sm:py-14">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
            {opportunityDiscovery.heading}
          </h2>
          <Link href={opportunityDiscovery.moreLink.href} className="shrink-0 whitespace-nowrap text-sm font-semibold text-ink-900 underline-offset-4 hover:underline">
            {opportunityDiscovery.moreLink.label} →
          </Link>
        </div>
        <p className="mt-2 text-sm text-ink-600">
          <span className="font-semibold text-ink-900">{opportunityDiscovery.subheading}</span> {opportunityDiscovery.subheadingRest}
        </p>

        {/* Mobile: a horizontal scroll-snap carousel. sm and up: the borderless grid. */}
        <div className="mt-6 sm:hidden">
          <OpportunityCarousel />
        </div>
        <div className="mt-6 hidden sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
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
      <div className="hidden bg-ink-900 py-12 text-paper sm:block sm:py-16">
        <Container className="flex flex-col gap-5">
          <h2 className="max-w-[22ch] font-serif text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
            {marketOpportunity.heading}
          </h2>
          <p className="max-w-[52ch] text-sm leading-relaxed text-ink-100 sm:text-base">{marketOpportunity.intro}</p>
          <p className="max-w-[38ch] font-serif text-lg italic leading-snug text-blush sm:text-xl">{marketOpportunity.statement}</p>
          <p className="max-w-[60ch] text-xs text-ink-300">{marketOpportunity.sourceNote}</p>
        </Container>
      </div>
    </section>
  );
}
