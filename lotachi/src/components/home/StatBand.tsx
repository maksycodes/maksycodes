import { marketOpportunity } from "@/content/home";
import { Container } from "../ui/Container";

// One compact stat band, shown at every width (unlike the old
// supply-statement block this replaces, which was desktop-only). The
// "129" is rendered as its own element so the count-up effect (Part 6) has
// something exact to animate — the full number is still in the static
// heading text underneath for no-JS and screen readers.
export function StatBand() {
  return (
    <div className="bg-ink-900 py-10 text-paper sm:py-14">
      <Container className="flex flex-col gap-3">
        <h2 className="max-w-[24ch] font-serif text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
          <span data-stat-number={marketOpportunity.statNumber}>{marketOpportunity.statNumber}</span>
          {marketOpportunity.heading.slice(String(marketOpportunity.statNumber).length)}
        </h2>
        <p className="max-w-[52ch] text-sm leading-relaxed text-ink-100 sm:text-base">{marketOpportunity.intro}</p>
        <p className="max-w-[60ch] text-xs text-ink-300">{marketOpportunity.sourceNote}</p>
      </Container>
    </div>
  );
}
