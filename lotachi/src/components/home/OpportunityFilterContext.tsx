"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// Shared selection state between CategoryGrid (the tiles) and
// MarketOpportunitySection (the example cards below it) — the two are
// separate homepage sections, so a tile click needs to reach the cards
// without a page reload or prop-drilling through page.tsx.
type OpportunityFilterContextValue = {
  selectedSlug: string | null;
  toggle: (slug: string) => void;
};

const OpportunityFilterContext = createContext<OpportunityFilterContextValue | null>(null);

export function OpportunityFilterProvider({ children }: { children: ReactNode }) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  function toggle(slug: string) {
    setSelectedSlug((current) => (current === slug ? null : slug));
  }

  return (
    <OpportunityFilterContext.Provider value={{ selectedSlug, toggle }}>{children}</OpportunityFilterContext.Provider>
  );
}

export function useOpportunityFilter() {
  const ctx = useContext(OpportunityFilterContext);
  if (!ctx) {
    throw new Error("useOpportunityFilter must be used within an OpportunityFilterProvider");
  }
  return ctx;
}
