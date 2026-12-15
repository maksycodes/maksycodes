import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { aboutPage } from "@/content/about";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { TikTokEmbed } from "@/components/about/TikTokEmbed";

export const metadata: Metadata = pageMetadata("/about", aboutPage.metaTitle, aboutPage.metaDescription);

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        {/* Hero: the letter's opening, alongside the founder's own portrait */}
        <Section ariaLabel="Our story" watermark>
          <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-14">
            <div className="order-2 md:order-1">
              <Badge tone="accent">{aboutPage.eyebrow}</Badge>
              <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-4xl">
                {aboutPage.headingBefore}
                <em className="italic">{aboutPage.headingEmphasis}</em>
              </h1>
              <p className="mt-2 text-sm italic text-ink-500">{aboutPage.byline}</p>
              <div className="mt-6 flex flex-col gap-4 text-ink-600">
                {aboutPage.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="order-1 overflow-hidden rounded-3xl md:order-2">
              <Image
                src={aboutPage.photo.src}
                alt={aboutPage.photo.alt}
                width={aboutPage.photo.width}
                height={aboutPage.photo.height}
                priority
                sizes="(min-width: 768px) 40vw, 100vw"
                className="h-[320px] w-full object-cover sm:h-[420px] md:h-[500px]"
              />
            </div>
          </div>
        </Section>

        {/* Rediscovering myself, alongside a recent no-foundation photo */}
        <Section ariaLabel={aboutPage.rediscovering.heading} className="border-t border-ink-100 bg-paper-muted">
          <div className="grid gap-10 md:grid-cols-[1fr,1.2fr] md:items-center md:gap-14">
            <figure>
              <div className="overflow-hidden rounded-3xl">
                <Image
                  src={aboutPage.rediscovering.photo.src}
                  alt={aboutPage.rediscovering.photo.alt}
                  width={aboutPage.rediscovering.photo.width}
                  height={aboutPage.rediscovering.photo.height}
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="h-[320px] w-full object-cover sm:h-[400px] md:h-[460px]"
                />
              </div>
              <figcaption className="mt-3 text-sm text-ink-500">{aboutPage.rediscovering.photo.caption}</figcaption>
            </figure>
            <div>
              <h2 className="font-serif text-2xl font-semibold italic text-ink-900 sm:text-3xl">
                {aboutPage.rediscovering.heading}
              </h2>
              <div className="mt-5 flex flex-col gap-4 text-ink-600">
                {aboutPage.rediscovering.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* The treatment that started it all, alongside the original video */}
        <Section ariaLabel={aboutPage.treatmentStory.heading} className="border-t border-ink-100">
          <div className="grid gap-10 md:grid-cols-[1.2fr,1fr] md:items-start md:gap-14">
            <div>
              <h2 className="font-serif text-2xl font-semibold italic text-ink-900 sm:text-3xl">
                {aboutPage.treatmentStory.heading}
              </h2>
              <div className="mt-5 flex flex-col gap-4 text-ink-600">
                {aboutPage.treatmentStory.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-5 text-xs text-ink-400">{aboutPage.treatmentStory.disclaimer}</p>
            </div>
            <TikTokEmbed video={aboutPage.treatmentStory.video} />
          </div>
        </Section>

        {/* The journey, in photos: a short, curated gallery from Amaka's own camera roll */}
        <Section ariaLabel={aboutPage.skinJourney.heading} className="border-t border-ink-100 bg-paper-muted">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl font-semibold italic text-ink-900 sm:text-3xl">
              {aboutPage.skinJourney.heading}
            </h2>
            <p className="mt-4 text-ink-600">{aboutPage.skinJourney.intro}</p>
          </div>
          <div
            className="mt-8 flex gap-4 overflow-x-auto px-6 pb-2 sm:px-8 xl:mx-auto xl:max-w-content xl:justify-center xl:overflow-visible"
            tabIndex={0}
            role="region"
            aria-label={aboutPage.skinJourney.heading}
          >
            {aboutPage.skinJourney.photos.map((photo) => (
              <figure key={photo.src} className="w-40 shrink-0 sm:w-48">
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 640px) 192px, 160px"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-ink-500">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-ink-400">{aboutPage.skinJourney.disclaimer}</p>
        </Section>

        {/* Discovering another way */}
        <Section ariaLabel={aboutPage.discovering.heading} className="border-t border-ink-100">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-serif text-2xl font-semibold italic text-ink-900 sm:text-3xl">
              {aboutPage.discovering.heading}
            </h2>
            <div className="mt-5 flex flex-col gap-4 text-ink-600">
              {aboutPage.discovering.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Section>

        {/* Turning experience into purpose */}
        <Section ariaLabel={aboutPage.purpose.heading} className="border-t border-ink-100 bg-paper-muted">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-serif text-2xl font-semibold italic text-ink-900 sm:text-3xl">{aboutPage.purpose.heading}</h2>
            <div className="mt-5 flex flex-col gap-4 text-ink-600">
              {aboutPage.purpose.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Section>

        {/* More than discounted beauty */}
        <Section ariaLabel={aboutPage.moreThan.heading} className="border-t border-ink-100">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-serif text-2xl font-semibold italic text-ink-900 sm:text-3xl">{aboutPage.moreThan.heading}</h2>
            <div className="mt-5 flex flex-col gap-4 text-ink-600">
              {aboutPage.moreThan.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <LinkButton href={aboutPage.moreThan.standardCta.href} variant="outline" className="mt-6">
              {aboutPage.moreThan.standardCta.label}
            </LinkButton>
          </div>
        </Section>

        {/* Vision and current stage, towards the end */}
        <Section ariaLabel="Vision and current stage" className="!py-14 border-t border-ink-100 bg-paper-muted sm:!py-20">
          <div className="mx-auto grid max-w-4xl gap-10 sm:grid-cols-2 sm:gap-14">
            <div>
              <Eyebrow>{aboutPage.vision.eyebrow}</Eyebrow>
              <h2 className="mt-2 font-serif text-xl font-semibold text-ink-900 sm:text-2xl">
                {aboutPage.vision.heading}
              </h2>
              <div className="mt-4 flex flex-col gap-3 text-sm text-ink-600">
                {aboutPage.vision.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div>
              <Eyebrow>{aboutPage.stage.eyebrow}</Eyebrow>
              <h2 className="mt-2 font-serif text-xl font-semibold text-ink-900 sm:text-2xl">
                {aboutPage.stage.heading}
              </h2>
              <div className="mt-4 flex flex-col gap-3 text-sm text-ink-600">
                {aboutPage.stage.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Closing, dual CTA */}
        <Section ariaLabel="Welcome" className="border-t border-ink-100 bg-ink-900 text-paper">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-ink-200">{aboutPage.closing.body}</p>
            <p className="mt-6 font-serif text-xl font-semibold">{aboutPage.closing.tagline}</p>
            <p className="mt-6 text-ink-200">{aboutPage.closing.welcome}</p>
            <p className="mt-1 text-sm italic text-ink-300">{aboutPage.closing.signoff}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <LinkButton href={aboutPage.cta.model.href} variant="inverse">
                {aboutPage.cta.model.label}
              </LinkButton>
              <LinkButton href={aboutPage.cta.provider.href} variant="outline-inverse">
                {aboutPage.cta.provider.label}
              </LinkButton>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
