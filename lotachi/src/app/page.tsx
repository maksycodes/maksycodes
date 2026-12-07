import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/home/Hero";
import { MarketOpportunitySection } from "@/components/home/MarketOpportunitySection";
import { Footer } from "@/components/Footer";

export const metadata = pageMetadata("/", `${siteConfig.name}: ${siteConfig.tagline}`, siteConfig.description);

// The audience split, how-it-works/standards teaser and founder/closing CTA
// previously lived here too, but are no longer shown on the homepage at any
// breakpoint — all of that content stays live and reachable from the nav
// (For Chi Chis, For Providers, How It Works, Our Standards, About) and the
// footer's own links, just not repeated on the home page itself.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <MarketOpportunitySection />
      </main>
      <Footer />
    </>
  );
}
