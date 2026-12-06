import Image from "next/image";
import { opportunityDiscovery, exampleOpportunities } from "@/content/home";
import { Eyebrow } from "../ui/Section";
import { Container } from "../ui/Container";

// A lightweight, photo-led preview card for the homepage carousel. Unlike
// the dense ui/OpportunityCard (full accordion of every transparency
// field, no photo), this card leads with the photo and a short meta line,
// and discloses the same real transparency fields on demand via a native
// <details>/<summary> so nothing here is decorative or a dead end.
function DiscoveryCard({
  item,
}: {
  item: (typeof opportunityDiscovery.items)[number];
}) {
  const opportunity = exampleOpportunities.find((entry) => entry.id === item.opportunityId);
  if (!opportunity) return null;

  return (
    <div className="flex w-[78%] shrink-0 flex-col rounded-[1.25rem] bg-white shadow-sm snap-start md:w-auto">
      <div className="overflow-hidden rounded-t-[1.25rem]">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          sizes="(min-width: 768px) 25vw, 78vw"
          className="h-52 w-full object-cover sm:h-60"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-5">
        <div className="flex min-h-[7.5rem] flex-col gap-1">
          <p className="flex items-center gap-1.5 text-xs font-medium text-accent-dark">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            Illustrative example, not a live listing
          </p>
          <h3 className="line-clamp-2 font-serif text-lg font-semibold leading-snug text-ink-900">
            {opportunity.title}
          </h3>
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

export function OpportunityDiscoverySection() {
  return (
    <section aria-label="Opportunity discovery" className="border-b border-ink-100 py-14 sm:py-20">
      <Container>
        <Eyebrow>{opportunityDiscovery.eyebrow}</Eyebrow>
        <h2 className="mt-2 max-w-[22ch] font-serif text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
          {opportunityDiscovery.heading}
        </h2>
      </Container>

      <div className="mt-6 flex items-start snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:px-8 md:mx-auto md:grid md:max-w-content md:grid-cols-4 md:overflow-visible">
        {opportunityDiscovery.items.map((item) => (
          <DiscoveryCard key={item.opportunityId} item={item} />
        ))}
      </div>
    </section>
  );
}
