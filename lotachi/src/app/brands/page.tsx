import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { brandsPage } from "@/content/brands";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { StatusTag } from "@/components/ui/StatusTag";
import { BrandForm } from "@/components/forms/BrandForm";

export const metadata: Metadata = pageMetadata("/brands", brandsPage.metaTitle, brandsPage.metaDescription);

export default function BrandsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={brandsPage.eyebrow}
          heading={brandsPage.heading}
          lead={brandsPage.intro}
          ctaLabel={brandsPage.pilot.cta.label}
          ctaHref={brandsPage.pilot.cta.href}
          secondaryLabel="See the four areas"
          secondaryHref="#partnership-areas"
          photo={{
            src: "/brands/hero.jpg",
            alt: "A makeup artist shaping a client's brows in a studio",
            width: 1600,
            height: 1140,
          }}
          photoPosition="55% center"
        />

        <Section id="partnership-areas" ariaLabel={brandsPage.areasHeading} spacing="compact" className="scroll-mt-20">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <h2 className="font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">{brandsPage.areasHeading}</h2>
            <p className="max-w-[46ch] text-sm text-ink-600">{brandsPage.statusNote}</p>
          </div>
          {/* Colour-blocked by status: the area open for conversations now
              is dark, planned and exploratory areas are paper, and the
              future Audiences idea sits on blush with its privacy terms. */}
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {brandsPage.areas.map((area, index) => {
              const dark = index === 0;
              const tone = dark ? "bg-ink-900 text-paper" : index === 3 ? "bg-blush-light text-ink-900" : "bg-paper-muted text-ink-900";
              return (
                <li key={area.heading} className={`flex flex-col p-6 sm:p-8 ${tone}`}>
                  <div className="flex items-center gap-3">
                    <StatusTag status={area.status} className={dark ? "!bg-blush !text-ink-900" : ""} />
                    <span className={`text-xs ${dark ? "text-paper/75" : "text-ink-500"}`}>{area.statusNote}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-medium leading-tight tracking-tight">{area.heading}</h3>
                  <p className={`mt-2 ${dark ? "text-paper/85" : "text-ink-600"}`}>{area.body}</p>
                  <ul className={`mt-4 flex flex-col gap-2 border-t pt-4 text-sm ${dark ? "border-paper/20" : "border-ink-900/10"}`}>
                    {area.points.map((point) => (
                      <li key={point} className="grid grid-cols-[1rem_1fr]">
                        <span aria-hidden="true" className={dark ? "text-blush" : "text-accent"}>
                          –
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  {area.note && <p className="mt-4 text-xs font-medium text-ink-600">{area.note}</p>}
                </li>
              );
            })}
          </ul>
        </Section>

        {/* The partnership enquiry form, restored on the founder's
            instruction (17 Dec). Every "Discuss a partnership" link and
            /providers' "Explore a partnership" point here. It replaces the
            old closing band, which repeated the CTA and the hero photo. */}
        <Section ariaLabel={brandsPage.formHeading} spacing="compact">
          <div id="brand-form" className="grid scroll-mt-24 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <Eyebrow>For brands</Eyebrow>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
                {brandsPage.formHeading}
              </h2>
              <p className="mt-4 max-w-[40ch] text-ink-600">{brandsPage.formIntro}</p>
              <p className="mt-4 max-w-[40ch] border-l-2 border-accent pl-3 text-sm text-ink-600">{brandsPage.pilot.body}</p>
            </div>
            <div className="border-t-2 border-ink-900 bg-white p-6 sm:p-8 lg:col-span-8 lg:self-start">
              <BrandForm />
            </div>
          </div>
        </Section>

        <Section ariaLabel="What LOTACHI does not do" spacing="compact" className="border-t border-ink-100">
          <p className="max-w-2xl text-sm text-ink-500">{brandsPage.disclaimer}</p>
        </Section>
      </main>
      {/* One sign-up action per page (D-20): the enquiry form is it. */}
      <Footer showNewsletter={false} />
    </>
  );
}
