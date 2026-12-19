import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { aboutPage } from "@/content/about";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { PullQuote } from "@/components/ui/PullQuote";
import { PhotoBreak } from "@/components/ui/PhotoBreak";
import { ClosingBand } from "@/components/ui/ClosingBand";
import { LinkButton } from "@/components/ui/Button";
import { TikTokEmbed } from "@/components/about/TikTokEmbed";

export const metadata: Metadata = pageMetadata("/about", aboutPage.metaTitle, aboutPage.metaDescription);

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        {/* Hero: the letter's opening line, alongside the founder's own portrait */}
        <PageHero
          eyebrow={aboutPage.eyebrow}
          heading={
            <>
              {aboutPage.headingBefore}
              <em className="italic text-accent">{aboutPage.headingEmphasis}</em>
            </>
          }
          lead={aboutPage.intro[0]}
          ctaLabel={aboutPage.cta.model.label}
          ctaHref={aboutPage.cta.model.href}
          photo={aboutPage.photo}
        />

        {/* The rest of the opening letter, kept in full below the hero */}
        <Section spacing="compact" containerClassName="pt-8 sm:pt-10">
          <div className="max-w-[65ch]">
            <p className="text-sm italic text-ink-500">{aboutPage.byline}</p>
            <div className="mt-4 flex flex-col gap-4 text-ink-600">
              {aboutPage.intro.slice(1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Section>

        {/* Rediscovering myself, alongside a recent no-foundation photo */}
        <Section spacing="compact" ariaLabel={aboutPage.rediscovering.heading} className="border-t border-ink-100 bg-paper-muted">
          <div className="grid gap-10 md:grid-cols-[1fr,1.2fr] md:items-center md:gap-14">
            <figure>
              <div className="overflow-hidden">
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
              <h2 className="font-serif text-2xl font-medium italic text-ink-900 sm:text-3xl">
                {aboutPage.rediscovering.heading}
              </h2>
              <div className="mt-5 flex flex-col gap-4 text-ink-600">
                {aboutPage.rediscovering.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6">
                <PullQuote>
                  That feeling (that something inaccessible might actually be within reach) is a big part of why I&rsquo;m
                  building LOTACHI.
                </PullQuote>
              </div>
            </div>
          </div>
        </Section>

        {/* The treatment that started it all, alongside the original video */}
        <Section spacing="compact" ariaLabel={aboutPage.treatmentStory.heading} className="border-t border-ink-100">
          <div className="grid gap-10 md:grid-cols-[1.2fr,1fr] md:items-start md:gap-14">
            <div>
              <h2 className="font-serif text-2xl font-medium italic text-ink-900 sm:text-3xl">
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
        <Section spacing="compact" ariaLabel={aboutPage.skinJourney.heading} className="border-t border-ink-100 bg-paper-muted">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-medium italic text-ink-900 sm:text-3xl">
              {aboutPage.skinJourney.heading}
            </h2>
            <p className="mt-4 text-ink-600">{aboutPage.skinJourney.intro}</p>
          </div>
          <div className="mt-8">
            <PhotoBreak
              ariaLabel={aboutPage.skinJourney.heading}
              images={aboutPage.skinJourney.photos.map((photo) => ({
                src: photo.src,
                alt: photo.alt,
                caption: photo.caption,
              }))}
            />
          </div>
          <p className="mt-6 max-w-2xl text-xs text-ink-400">{aboutPage.skinJourney.disclaimer}</p>
        </Section>

        {/* Discovering another way */}
        <Section spacing="compact" ariaLabel={aboutPage.discovering.heading} className="border-t border-ink-100">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl font-medium italic text-ink-900 sm:text-3xl">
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
        <Section spacing="compact" ariaLabel={aboutPage.purpose.heading} className="border-t border-ink-100 bg-paper-muted">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl font-medium italic text-ink-900 sm:text-3xl">{aboutPage.purpose.heading}</h2>
            <div className="mt-5 flex flex-col gap-4 text-ink-600">
              {aboutPage.purpose.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6">
              <PullQuote centered>And so, LOTACHI was born.</PullQuote>
            </div>
          </div>
        </Section>

        {/* More than discounted beauty */}
        <Section spacing="compact" ariaLabel={aboutPage.moreThan.heading} className="border-t border-ink-100">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl font-medium italic text-ink-900 sm:text-3xl">{aboutPage.moreThan.heading}</h2>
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
        <Section spacing="compact" ariaLabel="Vision and current stage" className="border-t border-ink-100 bg-paper-muted">
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-14">
            <div>
              <Eyebrow>{aboutPage.vision.eyebrow}</Eyebrow>
              <h2 className="mt-2 font-serif text-xl font-medium text-ink-900 sm:text-2xl">{aboutPage.vision.heading}</h2>
              <div className="mt-4 flex flex-col gap-3 text-sm text-ink-600">
                {aboutPage.vision.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div>
              <Eyebrow>{aboutPage.stage.eyebrow}</Eyebrow>
              <h2 className="mt-2 font-serif text-xl font-medium text-ink-900 sm:text-2xl">{aboutPage.stage.heading}</h2>
              <div className="mt-4 flex flex-col gap-3 text-sm text-ink-600">
                {aboutPage.stage.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Closing: mailing-list capture, plus both of the founder's original CTAs and her signoff */}
        <ClosingBand
          heading={aboutPage.closing.tagline}
          body={`${aboutPage.closing.body} ${aboutPage.closing.welcome}`}
          photo={aboutPage.closing.photo}
        >
          <p className="mt-4 text-sm italic text-paper/90">{aboutPage.closing.signoff}</p>
          <p className="mt-5 text-sm text-paper/85">
            Need models for your business?{" "}
            <Link href={aboutPage.cta.provider.href} className="font-medium text-paper underline underline-offset-2">
              {aboutPage.cta.provider.label}
            </Link>
          </p>
        </ClosingBand>
      </main>
      <Footer />
    </>
  );
}
