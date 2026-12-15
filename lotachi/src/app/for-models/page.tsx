import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { forModelsPage } from "@/content/forModels";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { EmailCaptureForm } from "@/components/EmailCaptureForm";

export const metadata: Metadata = pageMetadata("/for-models", forModelsPage.metaTitle, forModelsPage.metaDescription);

export default function ForModelsPage() {
  const faqByQuestion = new Map(forModelsPage.faqs.map((faq) => [faq.question, faq]));

  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="For Chi Chis" containerClassName="py-14 sm:py-20" watermark>
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className="motion-safe:animate-rise-in">
              <Eyebrow>{forModelsPage.eyebrow}</Eyebrow>
              <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                {forModelsPage.heading}
              </h1>
              <p className="mt-5 max-w-[46ch] text-ink-600 motion-safe:animate-rise-in [animation-delay:80ms]">
                {forModelsPage.intro}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-900">
                {forModelsPage.facts.map((fact) => (
                  <li key={fact} className="flex items-center gap-2">
                    <span aria-hidden="true" className="text-accent">
                      •
                    </span>
                    {fact}
                  </li>
                ))}
              </ul>
              <div className="mt-8 max-w-md motion-safe:animate-rise-in [animation-delay:160ms]">
                <EmailCaptureForm
                  source="for_models_hero_email_capture"
                  emailPlaceholder="you@email.com"
                  submitLabel="Join free"
                  variant="light"
                  idPrefix="for-models-hero"
                />
              </div>
            </div>

            <div className="relative overflow-visible motion-safe:animate-rise-in [animation-delay:120ms]">
              <div className="relative h-[280px] overflow-hidden sm:h-[360px] md:h-[440px]">
                <Image
                  src="/for-models/hero.jpg"
                  alt="A woman in a relaxed, thoughtful pose, representing that any age or look is welcome as a Chi Chi"
                  width={933}
                  height={1400}
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 left-4 hidden w-28 border-4 border-paper sm:block lg:w-36">
                <Image
                  src="/home/opportunity-microneedling.jpg"
                  alt="A Chi Chi receiving a supervised treatment"
                  width={400}
                  height={400}
                  sizes="150px"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Section>

        <Section ariaLabel="What taking part looks like" className="border-t border-ink-100">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            {forModelsPage.takingPart.heading}
          </h2>
          <p className="mt-4 max-w-[60ch] text-ink-600">{forModelsPage.takingPart.body}</p>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark">
            {forModelsPage.takingPart.kindsLabel}
          </p>
          <p className="mt-3 font-serif text-2xl text-ink-900 sm:text-3xl">
            {forModelsPage.takingPart.kinds.map((kind, index) => (
              <span key={kind}>
                {index > 0 && <span className="text-accent"> · </span>}
                {kind}
              </span>
            ))}
          </p>
        </Section>

        <Section ariaLabel="Good to know before you go" className="border-t border-ink-100 bg-paper-muted">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            Good to know before you go
          </h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-3">
            {forModelsPage.groups.map((group) => (
              <div key={group.label}>
                <p className="font-serif italic text-accent-dark">{group.label}</p>
                <div className="mt-4 flex flex-col gap-6 border-t border-ink-900/15 pt-4">
                  {group.items.map((item) => (
                    <div key={item.heading}>
                      <h3 className="font-serif text-lg font-semibold text-ink-900">{item.heading}</h3>
                      <p className="mt-2 text-sm text-ink-600">{item.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-ink-900 px-6 py-10 text-paper sm:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blush">
              {forModelsPage.safetyBasics.eyebrow}
            </p>
            <p className="mt-4 max-w-[60ch] font-serif text-xl italic leading-snug sm:text-2xl">
              {forModelsPage.safetyBasics.lines.join(" ")}{" "}
              <span className="text-blush">{forModelsPage.safetyBasics.emphasis}</span>
            </p>
          </div>
        </Section>

        <Section ariaLabel="The Model Care Standard" className="border-t border-ink-100 bg-blush">
          <Eyebrow>{forModelsPage.modelCareStandard.eyebrow}</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            {forModelsPage.modelCareStandard.heading}
          </h2>
          <p className="mt-4 max-w-[60ch] text-ink-700">{forModelsPage.modelCareStandard.intro}</p>
          <a href={forModelsPage.modelCareStandard.cta.href} className="mt-3 inline-block text-sm font-medium text-accent-dark underline underline-offset-4">
            {forModelsPage.modelCareStandard.cta.label}
          </a>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
            {forModelsPage.modelCareStandard.principles.map((principle) => (
              <div key={principle.heading} className="border-t border-ink-900/20 pt-4">
                <h3 className="font-serif text-lg font-semibold text-ink-900">{principle.heading}</h3>
                <p className="mt-2 text-sm text-ink-700">{principle.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-[70ch] text-xs text-ink-600">{forModelsPage.modelCareStandard.disclaimer}</p>
        </Section>

        <Section ariaLabel="Model FAQs" className="border-t border-ink-100">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="order-2 lg:order-1">
              {forModelsPage.faqGroups.map((group) => (
                <div key={group.label} className="mb-10 last:mb-0">
                  <h3 className="font-serif text-xl font-semibold text-ink-900">{group.label}</h3>
                  <div className="mt-4">
                    <FAQAccordion
                      items={group.questions.map((question) => {
                        const faq = faqByQuestion.get(question);
                        if (!faq) throw new Error(`Missing FAQ content for question: ${question}`);
                        return faq;
                      })}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="order-1 lg:order-2 lg:sticky lg:top-24 lg:h-fit">
              <Eyebrow>{forModelsPage.faqIntro.eyebrow}</Eyebrow>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink-900">
                {forModelsPage.faqIntro.heading}
              </h2>
              <p className="mt-4 text-ink-600">{forModelsPage.faqIntro.body}</p>
              <a
                href={forModelsPage.faqIntro.cta.href}
                className="mt-2 inline-block text-sm font-medium text-accent-dark underline underline-offset-4"
              >
                {forModelsPage.faqIntro.cta.label}
              </a>
            </div>
          </div>
        </Section>

        <section aria-label="Become a founding Chi Chi" className="border-t border-ink-100">
          <div className="grid sm:grid-cols-2">
            <div className="relative aspect-[4/3] w-full sm:aspect-auto">
              <Image
                src={forModelsPage.joinBand.photo.src}
                alt={forModelsPage.joinBand.photo.alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="bg-ink-900 text-paper">
              <div className="px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
                <h2 className="max-w-xl font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                  {forModelsPage.joinBand.headlineLines.map((line, index) => (
                    <span key={line} className={index === forModelsPage.joinBand.headlineEmphasisIndex ? "italic text-blush" : undefined}>
                      {line}{" "}
                    </span>
                  ))}
                </h2>
                <p className="mt-3 max-w-[52ch] text-ink-200">{forModelsPage.joinBand.body}</p>
                <div className="mt-6 max-w-xl">
                  <EmailCaptureForm
                    source="for_models_join_band_email_city_capture"
                    emailLabel={forModelsPage.joinBand.emailLabel}
                    emailPlaceholder={forModelsPage.joinBand.emailPlaceholder}
                    withCity
                    cityLabel={forModelsPage.joinBand.cityLabel}
                    cityPlaceholder={forModelsPage.joinBand.cityPlaceholder}
                    submitLabel={forModelsPage.joinBand.ctaLabel}
                    variant="dark"
                    idPrefix="for-models-join-band"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
