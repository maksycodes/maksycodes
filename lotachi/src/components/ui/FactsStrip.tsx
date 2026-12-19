type Fact = { value: string; caption: string };

export function FactsStrip({ items, tone = "light" }: { items: Fact[]; tone?: "light" | "dark" }) {
  const ruleClass = tone === "dark" ? "divide-ink-700 border-ink-700" : "divide-rule border-rule";
  const captionClass = tone === "dark" ? "text-ink-300" : "text-ink-500";
  const valueClass = tone === "dark" ? "text-paper" : "text-ink-900";

  return (
    <div className={`flex flex-wrap border-y sm:flex-nowrap ${ruleClass} divide-x`}>
      {items.map((item) => (
        <div key={item.caption} className="min-w-[45%] flex-1 px-4 py-5 text-center sm:min-w-0 sm:px-6">
          <p className={`font-serif text-2xl font-medium sm:text-3xl ${valueClass}`}>{item.value}</p>
          <p className={`mt-1 text-xs uppercase tracking-wide ${captionClass}`}>{item.caption}</p>
        </div>
      ))}
    </div>
  );
}
