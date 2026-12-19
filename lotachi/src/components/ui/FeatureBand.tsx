import { ReactNode } from "react";
import { LinkButton } from "./Button";
import { FactsStrip } from "./FactsStrip";

export function FeatureBand({
  heading,
  body,
  facts,
  cta,
  children,
}: {
  heading: string;
  body?: string;
  facts?: { value: string; caption: string }[];
  cta?: { label: string; href: string };
  children?: ReactNode;
}) {
  return (
    <div className="bg-ink-900 px-6 py-12 text-center text-paper sm:px-10 sm:py-16 lg:px-14">
      <h2 className="mx-auto max-w-xl font-serif text-2xl font-medium tracking-tight sm:text-3xl">{heading}</h2>
      {body && <p className="mx-auto mt-4 max-w-xl text-ink-200">{body}</p>}
      {facts && (
        <div className="mx-auto mt-6 max-w-xl">
          <FactsStrip items={facts} tone="dark" />
        </div>
      )}
      {children}
      {cta && (
        <LinkButton href={cta.href} variant="inverse" className="mt-7">
          {cta.label}
        </LinkButton>
      )}
    </div>
  );
}
