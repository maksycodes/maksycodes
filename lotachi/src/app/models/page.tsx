import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { modelsPage } from "@/content/models";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { SocialLinks } from "@/components/SocialLinks";
import { LinkButton } from "@/components/ui/Button";
import { ctas } from "@/content/global";
import { ModelForm } from "@/components/forms/ModelForm";

export const metadata: Metadata = pageMetadata("/models", modelsPage.metaTitle, modelsPage.metaDescription);

export default function ModelsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Join as a model" containerClassName="pt-10 sm:pt-14">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Eyebrow>{modelsPage.eyebrow}</Eyebrow>
              <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
                {modelsPage.headline}
              </h1>
              <p className="mt-4 max-w-[40ch] text-ink-600">{modelsPage.body}</p>

              <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/home/chichi-portrait-1.jpg"
                  alt="A Chi Chi laughing during her salon appointment"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-6 flex flex-col gap-4 border-t border-rule pt-5 text-sm text-ink-500">
                <p>{modelsPage.pilotFocusNote}</p>
                <p>
                  {modelsPage.note} {modelsPage.privacyNote}
                </p>
                <p>{modelsPage.paymentNote}</p>
                <p>{modelsPage.ageNote}</p>
              </div>

              <div className="mt-6 border-t border-rule pt-5">
                <h2 className="text-sm font-semibold text-ink-900">{modelsPage.social.heading}</h2>
                <p className="mt-2 text-sm text-ink-600">{modelsPage.social.body}</p>
                <SocialLinks className="mt-3 [&_a]:border-ink-200 [&_a]:text-ink-600 [&_a:hover]:border-ink-900 [&_a:hover]:text-ink-900" />
              </div>

              <p className="mt-6 text-sm text-ink-400">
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

              <div className="mt-8 flex flex-col gap-3 border-t-2 border-ink-900 pt-6">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-500">
                  Need models for your business?
                </p>
                <div className="flex flex-wrap gap-3">
                  <LinkButton href={ctas.londonPilot.href} variant="outline">
                    {ctas.londonPilot.label}
                  </LinkButton>
                  <LinkButton href={ctas.international.href} variant="outline">
                    {ctas.international.label}
                  </LinkButton>
                </div>
              </div>
            </div>

            <div className="border-t-2 border-ink-900 bg-white p-6 sm:p-8">
              <h2 className="font-serif text-lg font-medium text-ink-900">{modelsPage.formHeading}</h2>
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
