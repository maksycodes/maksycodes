import Link from "next/link";
import { businessPathways } from "@/content/home";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";

type Pathway = typeof businessPathways.providers;

function PathwayColumn({ pathway, id }: { pathway: Pathway; id: string }) {
  return (
    <div className="flex flex-col">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blush">{pathway.label}</p>
      <h3 id={id} className="mt-2 font-serif text-2xl font-medium leading-snug sm:text-3xl">
        {pathway.heading}
      </h3>
      <p className="mt-2 max-w-[46ch] text-sm text-paper/80 sm:text-base">{pathway.body}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
        <LinkButton href={pathway.cta.href} variant="inverse">
          {pathway.cta.label}
        </LinkButton>
        <Link
          href={pathway.secondary.href}
          className="inline-flex min-h-[44px] items-center text-sm font-medium text-paper underline decoration-paper/40 underline-offset-4 hover:decoration-paper"
        >
          {pathway.secondary.label}
        </Link>
      </div>
    </div>
  );
}

// One business section with two clear pathways: providers (the London and
// Essex founding-provider pilot) and brands. The dark band sets it apart
// from the consumer sections around it.
export function BusinessPathways() {
  return (
    <section aria-labelledby="business-heading" className="bg-ink-900 text-paper">
      <Container className="py-10 sm:py-14">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-paper/20 pb-4">
          <h2 id="business-heading" className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
            {businessPathways.heading}
          </h2>
          <p className="text-sm text-paper/75">
            {businessPathways.usLink.lead}{" "}
            <Link href={businessPathways.usLink.href} className="inline-flex min-h-[44px] items-center font-semibold text-paper underline decoration-paper/40 underline-offset-4 hover:decoration-paper">
              {businessPathways.usLink.label}
              <span aria-hidden="true" className="ml-1">→</span>
            </Link>
          </p>
        </div>
        <div className="mt-6 grid gap-7 sm:mt-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-paper/20">
          <div className="md:pr-10">
            <PathwayColumn pathway={businessPathways.providers} id="business-providers" />
          </div>
          <div className="border-t border-paper/20 pt-7 md:border-t-0 md:pl-10 md:pt-0">
            <PathwayColumn pathway={businessPathways.brands} id="business-brands" />
          </div>
        </div>
      </Container>
    </section>
  );
}
