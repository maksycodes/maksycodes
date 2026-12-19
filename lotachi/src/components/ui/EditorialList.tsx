import { ReactNode } from "react";

type Item = { number?: string; heading: string; body: string; tag?: ReactNode };

// Replaces every rounded-card-with-circled-number grid: a plain list under
// one black-cherry rule, each item separated by a thin rule, flowing into
// native CSS columns on larger screens (so item order stays top-to-bottom
// per column, not a strict row grid) rather than boxed cards.
export function EditorialList({ items, columns = 2 }: { items: Item[]; columns?: 1 | 2 | 4 }) {
  const colClass = columns === 4 ? "sm:columns-2 lg:columns-4" : columns === 2 ? "sm:columns-2" : "";

  return (
    <div className={`border-t-2 border-ink-900 ${colClass} gap-x-10`}>
      {items.map((item) => (
        <div key={item.heading} className="break-inside-avoid border-t border-rule py-6 first:border-t-0 sm:py-7">
          {item.tag && <div className="mb-2">{item.tag}</div>}
          {item.number && <span className="font-serif text-xl italic text-accent">{item.number}</span>}
          <h3 className={`font-serif text-lg font-medium text-ink-900 ${item.number ? "mt-2" : ""}`}>{item.heading}</h3>
          <p className="mt-2 text-sm text-ink-600">{item.body}</p>
        </div>
      ))}
    </div>
  );
}
