import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/home/Hero";
import { MarketOpportunitySection } from "@/components/home/MarketOpportunitySection";
import { StatusAudienceSection } from "@/components/home/StatusAudienceSection";
import { TrustSection } from "@/components/home/TrustSection";
import { ClosingSection } from "@/components/home/ClosingSection";
import { Footer } from "@/components/Footer";

export const metadata = pageMetadata("/", `${siteConfig.name}: ${siteConfig.tagline}`, siteConfig.description);

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <MarketOpportunitySection />
        <StatusAudienceSection />
        <TrustSection />
        <ClosingSection />
      </main>
      <Footer />
    </>
  );
}
