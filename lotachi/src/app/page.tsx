import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { MarketOpportunitySection } from "@/components/home/MarketOpportunitySection";
import { ChiChiDictionary } from "@/components/home/ChiChiDictionary";
import { HowItWorksAndStandard } from "@/components/home/HowItWorksAndStandard";
import { PartnersSection } from "@/components/home/PartnersSection";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Footer } from "@/components/Footer";

export const metadata = pageMetadata("/", `${siteConfig.name}: ${siteConfig.tagline}`, siteConfig.description);

// Full homepage per the approved editorial art direction concept: hero,
// category discovery, example opportunities, the Chi·Chi dictionary
// section, how it works + the Model Care Standard, partner paths, and a
// progressive closing CTA (email now, city optional, full preferences on
// the dedicated /models form).
export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <CategoryGrid />
        <MarketOpportunitySection />
        <ChiChiDictionary />
        <HowItWorksAndStandard />
        <PartnersSection />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
