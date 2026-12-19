import { ReactNode } from "react";

export function PullQuote({ children, centered = false }: { children: ReactNode; centered?: boolean }) {
  return (
    <blockquote className={centered ? "text-center" : "border-l-2 border-accent pl-6"}>
      {centered && <span aria-hidden="true" className="mx-auto mb-4 block h-0.5 w-10 bg-accent" />}
      <p className="font-serif text-xl italic leading-snug text-ink-900 sm:text-2xl">{children}</p>
    </blockquote>
  );
}
