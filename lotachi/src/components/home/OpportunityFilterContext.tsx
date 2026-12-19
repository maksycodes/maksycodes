"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// Shared selection state between CategoryExplorer (the tiles) and
// MarketOpportunitySection (the example cards below it); the two are
// separate homepage sections, so a tile click needs to reach the cards
// without a page reload or prop-drilling through page.tsx.
// The value is a taxonomy category id (src/content/taxonomy.ts), or null
// for the default, unfiltered view.
type OpportunityFilterContextValue = {
  selectedSlug: string | null;
  toggle: (slug: string) => void;
  select: (slug: string | null) => void;
};

const OpportunityFilterContext = createContext<OpportunityFilterContextValue | null>(null);

export function OpportunityFilterProvider({ children }: { children: ReactNode }) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  function toggle(slug: string) {
    setSelectedSlug((current) => (current === slug ? null : slug));
  }

  return (
    <OpportunityFilterContext.Provider value={{ selectedSlug, toggle, select: setSelectedSlug }}>{children}</OpportunityFilterContext.Provider>
  );
}

export function useOpportunityFilter() {
  const ctx = useContext(OpportunityFilterContext);
  if (!ctx) {
    throw new Error("useOpportunityFilter must be used within an OpportunityFilterProvider");
  }
  return ctx;
}
