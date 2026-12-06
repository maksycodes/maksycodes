import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { aboutPage } from "@/content/about";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = pageMetadata("/about", aboutPage.metaTitle, aboutPage.metaDescription);

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="About LOTACHI" watermark>
          <div className="max-w-2xl">
            <Badge tone="accent">{aboutPage.eyebrow}</Badge>
            <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
              {aboutPage.heading}
            </h1>
            <p className="mt-2 text-sm font-medium text-accent-dark">{aboutPage.descriptor}</p>
            <p className="mt-5 text-ink-600">{aboutPage.intro}</p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2 md:items-center md:gap-14">
            <div className="order-2 md:order-1">
              <h2 className="font-serif text-xl font-semibold text-ink-900">{aboutPage.founder.heading}</h2>
              <div className="mt-3 flex flex-col gap-3 text-ink-600">
                {aboutPage.founder.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="order-1 overflow-hidden rounded-3xl md:order-2">
              <Image
                src={aboutPage.founder.photo.src}
                alt={aboutPage.founder.photo.alt}
                width={aboutPage.founder.photo.width}
                height={aboutPage.founder.photo.height}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="h-[320px] w-full object-cover sm:h-[420px] md:h-[480px]"
                priority
              />
            </div>
          </div>

          <div className="mt-14 max-w-2xl">
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="font-serif text-lg font-semibold text-ink-900">{aboutPage.vision.heading}</h2>
                <p className="mt-2 text-ink-600">{aboutPage.vision.body}</p>
              </div>
              <div>
                <h2 className="font-serif text-lg font-semibold text-ink-900">{aboutPage.stage.heading}</h2>
                <p className="mt-2 text-ink-600">{aboutPage.stage.body}</p>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
