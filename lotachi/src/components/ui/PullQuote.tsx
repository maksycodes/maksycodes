import { ReactNode } from "react";

export function PullQuote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="border-l-2 border-accent pl-6">
      <p className="font-serif text-xl italic leading-snug text-ink-900 sm:text-2xl">{children}</p>
    </blockquote>
  );
}
