import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/home/Hero";
import { CategoryExplorer } from "@/components/home/CategoryExplorer";
import { MarketOpportunitySection } from "@/components/home/MarketOpportunitySection";
import { OpportunityFilterProvider } from "@/components/home/OpportunityFilterContext";
import { ChiChiDictionary } from "@/components/home/ChiChiDictionary";
import { HowItWorksAndStandard } from "@/components/home/HowItWorksAndStandard";
import { ClosingCta } from "@/components/home/ClosingCta";
import { StickyMobileJoinBar } from "@/components/home/StickyMobileJoinBar";
import { Footer } from "@/components/Footer";

export const metadata = pageMetadata("/", `${siteConfig.name}: ${siteConfig.tagline}`, siteConfig.description);

// The shorter homepage: hero, the category explorer, illustrative example
// opportunities, the Chi Chi dictionary section, a
// compact how-it-works (steps + Model Care Standard strip + provider/brand
// links), and a closing join band. The separate four-tile "For partners"
// section is retired: its two destinations now live as the link blocks
// inside HowItWorksAndStandard. The 129-spaces market stat moved to
// /for-providers, where it's evidence for the audience it's about.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <OpportunityFilterProvider>
          <CategoryExplorer />
          <MarketOpportunitySection />
        </OpportunityFilterProvider>
        <ChiChiDictionary />
        <HowItWorksAndStandard />
        <ClosingCta />
      </main>
      <Footer showNewsletter={false} />
      <StickyMobileJoinBar />
    </>
  );
}
