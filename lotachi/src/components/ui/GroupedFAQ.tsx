import { FAQAccordion } from "./FAQAccordion";

type FaqItem = { question: string; answer: string };
type Group = { id: string; label: string; items: FaqItem[] };

// Topic groups for /faq: a jump list (sticky on desktop, a wrap of links on
// mobile) beside one titled block per group. Every group shares one
// accordion, so only one answer is open on the page at a time.
export function GroupedFAQ({ groups, contentsLabel }: { groups: Group[]; contentsLabel: string }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <nav aria-label={contentsLabel} className="lg:col-span-3">
        <div className="lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">{contentsLabel}</p>
          <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:border-l lg:border-rule">
            {groups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="inline-flex min-h-[44px] items-center rounded-[2px] border border-rule px-3 text-sm text-ink-900 hover:border-ink-900 lg:min-h-0 lg:border-0 lg:px-4 lg:py-1.5 lg:hover:text-accent"
                >
                  {group.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <div className="flex flex-col gap-12 lg:col-span-9">
        {groups.map((group) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="scroll-mt-24">
            <h2 id={`${group.id}-heading`} className="mb-4 font-serif text-2xl font-medium text-ink-900 sm:text-3xl">
              {group.label}
            </h2>
            <FAQAccordion items={group.items} group="faq" />
          </section>
        ))}
      </div>
    </div>
  );
}
