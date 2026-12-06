import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/home/Hero";
import { WhereWeAreSection } from "@/components/home/WhereWeAreSection";
import { OpportunityDiscoverySection } from "@/components/home/OpportunityDiscoverySection";
import { BeautyMeetsOpportunitySection } from "@/components/home/BeautyMeetsOpportunitySection";
import { HowItWorksTeaserSection } from "@/components/home/HowItWorksTeaserSection";
import { ModelCareStandardSection } from "@/components/home/ModelCareStandardSection";
import { BrandsPartnershipSection } from "@/components/home/BrandsPartnershipSection";
import { FounderSection } from "@/components/home/FounderSection";
import { EarlyAccessSection } from "@/components/home/EarlyAccessSection";
import { Footer } from "@/components/Footer";

export const metadata = pageMetadata("/", `${siteConfig.name}: ${siteConfig.tagline}`, siteConfig.description);

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <WhereWeAreSection />
        <OpportunityDiscoverySection />
        <BeautyMeetsOpportunitySection />
        <HowItWorksTeaserSection />
        <ModelCareStandardSection />
        <BrandsPartnershipSection />
        <FounderSection />
        <EarlyAccessSection />
      </main>
      <Footer />
    </>
  );
}
