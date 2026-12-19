import { FAQAccordion } from "./FAQAccordion";

type FaqItem = { question: string; answer: string };
type Group = { label: string; items: FaqItem[] };

// Two columns on desktop (one per group: audience or topic), a small
// uppercase subheading above each, reusing the existing FAQAccordion
// (already rule-divided, no boxes) rather than a parallel implementation.
export function GroupedFAQ({ groups }: { groups: Group[] }) {
  return (
    <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-12">
      {groups.map((group) => (
        <div key={group.label}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">{group.label}</p>
          <FAQAccordion items={group.items} group="faq" />
        </div>
      ))}
    </div>
  );
}
