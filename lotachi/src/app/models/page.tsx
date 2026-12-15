import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { modelsPage } from "@/content/models";
import { siteConfig } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { SocialLinks } from "@/components/SocialLinks";
import { ModelForm } from "@/components/forms/ModelForm";

export const metadata: Metadata = pageMetadata("/models", modelsPage.metaTitle, modelsPage.metaDescription);

export default function ModelsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Join as a model" watermark>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Badge tone="accent">{modelsPage.eyebrow}</Badge>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                {modelsPage.headline}
              </h1>
              <p className="mt-5 text-ink-600">{modelsPage.body}</p>

              <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-[2px]">
                <Image
                  src={modelsPage.heroPhoto.src}
                  alt={modelsPage.heroPhoto.alt}
                  width={modelsPage.heroPhoto.width}
                  height={modelsPage.heroPhoto.height}
                  className="h-full w-full object-cover"
                  sizes="(min-width: 1024px) 40vw, 90vw"
                />
              </div>

              <div className="mt-5 border-l-2 border-accent bg-paper-muted p-4 text-sm text-ink-700">
                {modelsPage.pilotFocusNote}
              </div>

              <ul className="mt-4 flex flex-col gap-2.5">
                {[modelsPage.note, modelsPage.privacyNote, modelsPage.paymentNote, modelsPage.ageNote].map((item) => (
                  <li key={item} className="relative pl-4 text-sm leading-relaxed text-ink-500">
                    <span aria-hidden className="absolute left-0 top-[0.6em] h-px w-2.5 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-[2px] border-t-[3px] border-ink-900 bg-white p-5">
                <h2 className="text-sm font-semibold text-ink-900">{modelsPage.social.heading}</h2>
                <p className="mt-2 text-sm text-ink-600">{modelsPage.social.body}</p>
                <SocialLinks className="mt-3 [&_a]:border-ink-200 [&_a]:text-ink-600 [&_a:hover]:border-ink-900 [&_a:hover]:text-ink-900" />
              </div>

              <p className="mt-4 text-sm text-ink-400">
                Not ready to sign up yet?{" "}
                <Link href="/how-it-works" className="text-accent underline underline-offset-2">
                  See how it works
                </Link>{" "}
                or read the{" "}
                <Link href="/faq" className="text-accent underline underline-offset-2">
                  FAQ
                </Link>
                .
              </p>

              <p className="mt-1 text-sm text-ink-400">
                Interested in listing opportunities instead?{" "}
                <Link href="/providers" className="text-accent underline underline-offset-2">
                  Become a Founding Provider
                </Link>
                .
              </p>
            </div>

            <div className="rounded-[2px] border-t-[3px] border-ink-900 bg-white p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-ink-900">{modelsPage.formHeading}</h2>
              <p className="mt-1 text-sm text-ink-500">{modelsPage.formIntro}</p>
              <div className="mt-6">
                <ModelForm />
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
