import { siteConfig } from "@/content/global";
import type { FaqGroup } from "@/content/faq";

// schema.org structured data (JSON-LD) for search engines and AI assistants.
// Built only from copy that is already published on the site: no new claims,
// no service area, ratings, prices or availability. Keep it that way; it is
// public copy in machine-readable form and the same content rules apply.

const siteUrl = `https://${siteConfig.domain}`;
const orgId = `${siteUrl}/#organization`;

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: siteConfig.name,
      url: `${siteUrl}/`,
      logo: `${siteUrl}/icon-512.png`,
      description: siteConfig.description,
      email: siteConfig.emails.general,
      founder: { "@type": "Person", name: "Amaka Ananti" },
      sameAs: Object.values(siteConfig.social),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteConfig.name,
      url: `${siteUrl}/`,
      inLanguage: "en-GB",
      publisher: { "@id": orgId },
    },
  ],
};

// Mirrors the questions and answers shown on /faq, word for word.
export function faqStructuredData(groups: FaqGroup[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${siteUrl}/faq`,
    mainEntity: groups.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    ),
  };
}
