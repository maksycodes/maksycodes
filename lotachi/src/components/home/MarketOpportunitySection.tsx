import Image from "next/image";
import { marketOpportunity, opportunityDiscovery, exampleOpportunities } from "@/content/home";
import { Container } from "../ui/Container";

// A photo-led preview card: leads with the photo and a short meta line, and
// discloses the same real transparency fields on demand via a native
// <details>/<summary> so nothing here is decorative or a dead end.
function ListingCard({ item }: { item: (typeof opportunityDiscovery.items)[number] }) {
  const opportunity = exampleOpportunities.find((entry) => entry.id === item.opportunityId);
  if (!opportunity) return null;

  return (
    <div className="flex flex-col rounded-[1.25rem] bg-white shadow-sm">
      <div className="overflow-hidden rounded-t-[1.25rem]">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="h-56 w-full object-cover sm:h-64"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-5">
        <div className="flex min-h-[7.5rem] flex-col gap-1">
          <p className="flex items-center gap-1.5 text-xs font-medium text-accent-dark">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            Illustrative example, not a live listing
          </p>
          <h3 className="line-clamp-2 font-serif text-lg font-semibold leading-snug text-ink-900">{opportunity.title}</h3>
          <p className="text-sm text-ink-500">
            {opportunity.category} · {opportunity.location} · Supervised
          </p>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-base font-semibold text-ink-900">{opportunity.modelPrice}</span>
        </div>
        <details className="group mt-2">
          <summary className="cursor-pointer list-none text-sm font-semibold text-accent-dark [&::-webkit-details-marker]:hidden">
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

// The page's centrepiece: a large-type statement of real market demand,
// directly followed by a dense grid of what that demand actually looks like
// — leading with specifics (who performs it, supervision, eligibility,
// aftercare, cancellation terms) that a generic opportunity list doesn't
// show, rather than illustration-only cards.
export function MarketOpportunitySection() {
  return (
    <section aria-label="Market opportunity and example listings" className="border-b border-ink-100 py-14 sm:py-20">
      <Container>
        <h2 className="max-w-[26ch] font-serif text-3xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-4xl">
          {marketOpportunity.heading}
        </h2>
        <p className="mt-4 max-w-[52ch] text-lg text-ink-600">{marketOpportunity.intro}</p>

        <dl className="mt-8 flex flex-wrap items-start gap-x-10 gap-y-6">
          {marketOpportunity.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dd className="font-serif text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">{stat.value}</dd>
              <dt className="mt-1 max-w-[14ch] text-xs text-ink-500">{stat.label}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-3 max-w-[60ch] text-xs text-ink-400">{marketOpportunity.sourceNote}</p>

        <h3 className="mt-14 font-serif text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
          {opportunityDiscovery.heading}
        </h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {opportunityDiscovery.items.map((item) => (
            <ListingCard key={item.opportunityId} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
