import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { brandsPage } from "@/content/brands";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { BrandForm } from "@/components/forms/BrandForm";

export const metadata: Metadata = pageMetadata("/brands", brandsPage.metaTitle, brandsPage.metaDescription);

export default function BrandsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="For brands" watermark>
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <Badge tone="accent">{brandsPage.eyebrow}</Badge>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                {brandsPage.heading}
              </h1>
              <p className="mt-5 text-ink-600">{brandsPage.intro}</p>
            </div>

            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/brands/hero.jpg"
                alt="A makeup artist demonstrating a lip-color application on a model during a product workshop"
                width={1600}
                height={1140}
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-[280px] w-full object-cover sm:h-[360px] md:h-[420px]"
              />
            </div>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {brandsPage.sections.map((section) => (
              <div key={section.heading} className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
                <h2 className="font-semibold text-ink-900">{section.heading}</h2>
                <p className="mt-2 text-sm text-ink-600">{section.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section ariaLabel="Built around your operations" className="border-t border-ink-100">
          <div className="max-w-2xl">
            <h2 className="text-xl font-semibold text-ink-900">{brandsPage.builtAround.heading}</h2>
            <p className="mt-3 text-ink-600">{brandsPage.builtAround.body}</p>
          </div>
        </Section>

        <Section ariaLabel="Explore a pilot partnership" className="border-t border-ink-100 bg-ink-900 text-paper">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight">{brandsPage.pilot.heading}</h2>
            <p className="mt-3 text-ink-200">{brandsPage.pilot.body}</p>
            <LinkButton href={brandsPage.pilot.cta.href} variant="inverse" className="mt-6">
              {brandsPage.pilot.cta.label}
            </LinkButton>
          </div>
        </Section>

        <Section ariaLabel="Brand partnership enquiry" className="border-t border-ink-100" watermark>
          <div className="mx-auto max-w-2xl">
            <Badge tone="accent">{brandsPage.eyebrow}</Badge>
            <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
              {brandsPage.formHeading}
            </h2>
            <p className="mt-3 text-ink-600">{brandsPage.formIntro}</p>

            <div id="brand-form" className="mt-8 scroll-mt-24 rounded-2xl border border-ink-100 bg-white p-6 shadow-sm sm:p-8">
              <BrandForm />
            </div>
          </div>
        </Section>

        <Section ariaLabel="What LOTACHI does not do" className="border-t border-ink-100">
          <p className="max-w-2xl text-sm text-ink-500">{brandsPage.disclaimer}</p>
        </Section>
      </main>
      <Footer />
    </>
  );
}
