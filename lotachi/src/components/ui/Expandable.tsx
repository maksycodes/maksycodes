import { ReactNode } from "react";

// A single expandable section (native <details>): the place for detail
// that used to sit open on the page as paragraphs. Same plus/rotate
// affordance as FAQAccordion, so the two read as one pattern. "dark" is
// for an ink-900 (black cherry) surface.
export function Expandable({
  summary,
  children,
  tone = "light",
  defaultOpen = false,
}: {
  summary: string;
  children: ReactNode;
  tone?: "light" | "dark";
  defaultOpen?: boolean;
}) {
  const dark = tone === "dark";
  return (
    <details
      open={defaultOpen}
      className={`group border-t py-4 ${dark ? "border-ink-700" : "border-ink-200"}`}
    >
      <summary
        className={`flex cursor-pointer list-none items-center justify-between gap-4 font-medium ${
          dark ? "text-paper" : "text-ink-900"
        }`}
      >
        {summary}
        <span
          aria-hidden="true"
          className={`shrink-0 transition-transform group-open:rotate-45 ${dark ? "text-blush" : "text-ink-400"}`}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      </summary>
      <div className={`mt-3 text-sm motion-safe:group-open:animate-rise-in ${dark ? "text-ink-200" : "text-ink-600"}`}>
        {children}
      </div>
    </details>
  );
}
