import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { forModelsPage } from "@/content/forModels";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

export const metadata: Metadata = pageMetadata("/for-models", forModelsPage.metaTitle, forModelsPage.metaDescription);

export default function ForModelsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="For Chi Chis" containerClassName="py-14 sm:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className="motion-safe:animate-rise-in">
              <Badge tone="accent">{forModelsPage.eyebrow}</Badge>
              <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                {forModelsPage.headingBefore}
                <em className="italic text-accent">{forModelsPage.headingEmphasis}</em>
                {forModelsPage.headingAfter}
              </h1>
              <p className="mt-5 max-w-[46ch] text-ink-600 motion-safe:animate-rise-in [animation-delay:80ms]">
                {forModelsPage.intro}
              </p>
              <LinkButton
                href={forModelsPage.cta.href}
                variant="accent"
                className="mt-8 motion-safe:animate-rise-in [animation-delay:160ms]"
              >
                {forModelsPage.cta.label}
              </LinkButton>
            </div>

            <div className="overflow-hidden rounded-3xl motion-safe:animate-rise-in [animation-delay:120ms]">
              <Image
                src="/for-models/hero.jpg"
                alt="A woman in a relaxed, thoughtful pose, representing that any age or look is welcome as a Chi Chi"
                width={933}
                height={1400}
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-[280px] w-full object-cover sm:h-[360px] md:h-[440px]"
              />
            </div>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2">
            {forModelsPage.sections.map((section, index) => (
              <div
                key={section.heading}
                className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent-dark">
                  {index + 1}
                </span>
                <h2 className="mt-4 font-serif text-lg font-semibold text-ink-900">{section.heading}</h2>
                <p className="mt-2 text-sm text-ink-600">{section.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section ariaLabel="Model FAQs" className="border-t border-ink-100 bg-paper-muted">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            Questions models ask
          </h2>
          <div className="mt-10 max-w-3xl">
            <FAQAccordion items={forModelsPage.faqs} />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
