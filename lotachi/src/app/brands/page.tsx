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
              <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                {brandsPage.heading}
              </h1>
              <p className="mt-5 text-ink-600">{brandsPage.intro}</p>
              <p className="mt-2 text-sm text-ink-500">{brandsPage.introNote}</p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <LinkButton href={brandsPage.heroCta.href} variant="accent">
                  {brandsPage.heroCta.label}
                </LinkButton>
                <LinkButton href={brandsPage.heroCtaSecondary.href} variant="outline">
                  {brandsPage.heroCtaSecondary.label}
                </LinkButton>
              </div>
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
                style={{ objectPosition: "62% 40%" }}
              />
            </div>
          </div>
        </Section>

        <Section ariaLabel="What we're building for brands" id="building" className="scroll-mt-20 border-t border-ink-100">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink-900">{brandsPage.buildingHeading}</h2>
            <p className="mt-3 text-ink-600">{brandsPage.buildingIntro}</p>
          </div>

          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            {brandsPage.sectionGroups.map((group) => (
              <div key={group.heading}>
                <h3 className="font-serif text-sm font-semibold italic text-accent-dark">{group.heading}</h3>
                <div className="mt-4 flex flex-col gap-6">
                  {group.items.map((item) => (
                    <div key={item.heading}>
                      <h4 className="font-semibold text-ink-900">{item.heading}</h4>
                      <p className="mt-1.5 text-sm text-ink-600">{item.body}</p>
                    </div>
                  ))}
                </div>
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

        <Section ariaLabel="Explore a pilot partnership" id="brand-form" className="scroll-mt-20 border-t border-ink-100 bg-ink-900 text-paper">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-serif text-2xl font-semibold tracking-tight">{brandsPage.pilot.heading}</h2>
              <p className="mt-3 text-ink-200">{brandsPage.pilot.body}</p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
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
