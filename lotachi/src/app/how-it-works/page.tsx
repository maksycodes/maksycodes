import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { howItWorksPage } from "@/content/howItWorksPage";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { StatusTag } from "@/components/ui/StatusTag";
import { EditorialList } from "@/components/ui/EditorialList";
import { PhotoBreak } from "@/components/ui/PhotoBreak";
import { ClosingBand } from "@/components/ui/ClosingBand";
import { LinkButton } from "@/components/ui/Button";
import { nav } from "@/content/global";

export const metadata: Metadata = pageMetadata(
  "/how-it-works",
  howItWorksPage.metaTitle,
  howItWorksPage.metaDescription,
);

// The content's three-way legend ("available"/"pilot"/"future") maps onto
// StatusTag's now/pilot/planned states, reused per-stage below.
const statusTagFor: Record<string, "now" | "pilot" | "planned"> = {
  available: "now",
  pilot: "pilot",
  future: "planned",
};

export default function HowItWorksPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={howItWorksPage.eyebrow}
          heading={howItWorksPage.heading}
          lead={howItWorksPage.intro}
          ctaLabel={nav.ctaModel.label}
          ctaHref={nav.ctaModel.href}
          photo={{
            src: "/how-it-works/hero.jpg",
            alt: "A close-up of a Chi Chi with freckles and a septum piercing, looking thoughtfully to one side in warm light",
            width: 1603,
            height: 2000,
          }}
        />

        <Section ariaLabel="How we describe progress" containerClassName="pt-10 sm:pt-14">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {howItWorksPage.stageLegend.map((item) => (
              <div key={item.stage} className="flex items-center gap-2">
                <StatusTag status={statusTagFor[item.stage]} />
                <p className="text-sm text-ink-600">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-ink-400">{howItWorksPage.statusLegend.disclosure}</p>
        </Section>

        <Section ariaLabel="The five stages" className="border-t border-ink-100">
          <ol className="flex flex-col gap-14">
            {howItWorksPage.stages.map((stage) => (
              <li key={stage.id} id={stage.id} className="border-t border-ink-100 pt-14 first:border-t-0 first:pt-0">
                <div className="max-w-2xl">
                  <p aria-hidden="true" className="font-serif text-sm font-medium text-accent">
                    {stage.number}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-ink-900 sm:text-3xl">{stage.title}</h2>
                  <p className="mt-2 text-base font-medium text-ink-500">{stage.tagline}</p>
                  <p className="mt-5 text-ink-700">{stage.intendedExperience}</p>

                  <div className="mt-6 flex items-start gap-2">
                    <StatusTag status="now" />
                    <p className="text-sm text-ink-600">{stage.todayBody}</p>
                  </div>

                  {stage.plannedNote && (
                    <div className="mt-3 flex items-start gap-2">
                      <StatusTag status="planned" />
                      <p className="text-sm text-ink-500">{stage.plannedNote}</p>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-14 max-w-2xl text-sm text-ink-500">{howItWorksPage.note}</p>
        </Section>

        <Section ariaLabel="Chi Chis and providers on LOTACHI" containerClassName="py-10 sm:py-14 border-t border-ink-100">
          <PhotoBreak
            ariaLabel="Chi Chis and providers on LOTACHI"
            images={[
              { src: "/home/chichi-portrait-1.jpg", alt: "A Chi Chi laughing during her salon appointment" },
              { src: "/for-providers/hero.jpg", alt: "A practitioner applying a brow treatment to a client in a professional studio" },
              { src: "/home/chichi-portrait-4.jpg", alt: "A Chi Chi laughing joyfully" },
            ]}
          />
        </Section>

        <Section ariaLabel="What's next for LOTACHI" className="border-t border-ink-100">
          <Eyebrow>{howItWorksPage.whatsNext.eyebrow}</Eyebrow>
          <h2 className="mt-2 max-w-xl font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
            {howItWorksPage.whatsNext.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-ink-600">{howItWorksPage.whatsNext.intro}</p>

          <div className="mt-8 grid gap-x-10 sm:grid-cols-3">
            {howItWorksPage.whatsNext.groups.map((group) => (
              <div key={group.heading}>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">{group.heading}</p>
                <EditorialList items={group.items} columns={1} />
              </div>
            ))}
          </div>
        </Section>

        <Section ariaLabel="Who this is for" className="border-t border-ink-100">
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="font-serif text-xl font-medium text-ink-900">{howItWorksPage.forModels.heading}</h2>
              <p className="mt-3 text-sm text-ink-600">
                {howItWorksPage.forModels.opportunityTypesHeading}: {howItWorksPage.forModels.opportunityTypes.join(", ")}.
              </p>
              <ul className="mt-4 space-y-2 border-t border-rule pt-4">
                {howItWorksPage.forModels.caveats.map((item) => (
                  <li key={item} className="text-sm text-ink-600">
                    {item}
                  </li>
                ))}
              </ul>
              <LinkButton href={nav.ctaModel.href} variant="outline" className="mt-6">
                {nav.ctaModel.label}
              </LinkButton>
            </div>

            <div>
              <h2 className="font-serif text-xl font-medium text-ink-900">{howItWorksPage.forProviders.heading}</h2>
              <p className="mt-3 text-sm text-ink-600">
                {howItWorksPage.forProviders.audiencesHeading}: {howItWorksPage.forProviders.audiences.join(", ")}.
              </p>
              <LinkButton href={nav.ctaProvider.href} variant="outline" className="mt-6">
                {nav.ctaProvider.label}
              </LinkButton>
            </div>
          </div>
        </Section>

        <ClosingBand
          heading="Free to join, from anywhere."
          body="Leave your email and we'll let you know when early access opens near you. This is just our mailing list, not the model or provider sign-up — nothing else is needed yet."
          emailSource="how_it_works_closing_band"
          photo={{
            src: "/home/audience-chi-chis.jpg",
            alt: "A group of Chi Chis laughing together",
            width: 1600,
            height: 1200,
          }}
        />
      </main>
      <Footer />
    </>
  );
}
