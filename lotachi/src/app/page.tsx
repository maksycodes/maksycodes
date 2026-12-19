import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/home/Hero";
import { WhyFree } from "@/components/home/WhyFree";
import { ExploreSection } from "@/components/home/ExploreSection";
import { ChiChiDictionary } from "@/components/home/ChiChiDictionary";
import { TrustBand } from "@/components/home/TrustBand";
import { BusinessPathways } from "@/components/home/BusinessPathways";
import { ClosingCta } from "@/components/home/ClosingCta";
import { StickyMobileJoinBar } from "@/components/home/StickyMobileJoinBar";
import { Footer } from "@/components/Footer";

export const metadata = pageMetadata("/", `${siteConfig.name}: ${siteConfig.tagline}`, siteConfig.description);

// The concise homepage (founder brief, 19 Dec): it introduces LOTACHI and
// links out for detail, rather than explaining everything.
//   Hero: benefit, "no modelling experience", CTA, pre-launch status.
//   Why free: two sentences and a photo reassurance (detail on /how-it-works).
//   Explore: compact category chips (detail on tap) and three examples.
//   Chi Chi: the dictionary entry, short form.
//   Trust: founder (→ /about) and the Model Care Standard (→ /standards).
//   Businesses: providers and brands, one band, two pathways.
//   Closing: registration CTA, worldwide demand message, now/pilot/planned.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <WhyFree />
        <ExploreSection />
        <ChiChiDictionary />
        <TrustBand />
        <BusinessPathways />
        <ClosingCta />
      </main>
      <Footer showNewsletter={false} />
      <StickyMobileJoinBar />
    </>
  );
}
