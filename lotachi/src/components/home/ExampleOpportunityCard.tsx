import { categoryById } from "@/content/taxonomy";
import Image from "next/image";
import { opportunityDiscovery, exampleOpportunities } from "@/content/home";

type Item = (typeof opportunityDiscovery.items)[number];

// Shared between the desktop grid (MarketOpportunitySection) and the
// mobile carousel (OpportunityCarousel) so the card markup only exists
// once. EXAMPLE badge and MODEL PRICE tag sit on the photo itself, then a
// single condensed meta line (e.g. "Final-year student · educator
// present") shows beneath: no expand/collapse, since the card's whole
// point is showing the transparency fields upfront.
export function ExampleOpportunityCard({ item }: { item: Item }) {
  const opportunity = exampleOpportunities.find((entry) => entry.id === item.opportunityId);
  if (!opportunity) return null;

  return (
    <div className="flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[4/5]">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 82vw"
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
          {categoryById(opportunity.categoryId).label} · {opportunity.location}
        </p>
        <h3 className="line-clamp-2 font-serif text-base font-medium leading-snug text-ink-900">{opportunity.title}</h3>
        <p className="mt-2 border-t border-ink-100 pt-2 text-sm text-ink-600">{item.metaLine}</p>
        <details className="group mt-2">
          <summary className="cursor-pointer list-none text-sm font-medium text-accent-dark marker:content-none">
            <span className="border-b border-accent-dark/40 group-open:hidden">{opportunityDiscovery.expandLabel}</span>
            <span className="hidden border-b border-accent-dark/40 group-open:inline">Hide details</span>
          </summary>
          <ul className="mt-2 flex flex-col gap-1 text-sm text-ink-600">
            {item.whatToExpect.map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>
              {opportunityDiscovery.purposeLabel}: {opportunity.reason}.
            </li>
            {opportunity.eligibility.length > 0 && (
              <li>
                {opportunityDiscovery.requirementsLabel}: {opportunity.eligibility.join(". ")}.
              </li>
            )}
          </ul>
        </details>
      </div>
    </div>
  );
}
