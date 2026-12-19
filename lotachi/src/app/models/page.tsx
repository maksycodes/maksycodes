import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { modelsPage } from "@/content/models";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ctas } from "@/content/global";
import { ModelForm } from "@/components/forms/ModelForm";

export const metadata: Metadata = pageMetadata("/models", modelsPage.metaTitle, modelsPage.metaDescription);

export default function ModelsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Join as a model" spacing="compact">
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

              <ul className="mt-6 flex flex-col gap-2 border-t border-rule pt-5 text-sm text-ink-600">
                {modelsPage.points.map((point) => (
                  <li key={point} className="grid grid-cols-[1.25rem_1fr]">
                    <span aria-hidden="true" className="text-accent">
                      ✓
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm text-ink-500">
                Not ready yet?{" "}
                <Link href="/how-it-works" className="text-accent underline underline-offset-2">
                  See how it works
                </Link>{" "}
                or read the{" "}
                <Link href="/faq" className="text-accent underline underline-offset-2">
                  FAQ
                </Link>
                .
              </p>

              <p className="mt-3 text-sm text-ink-500">
                Need models for your business?{" "}
                <Link href={ctas.londonPilot.href} className="text-accent underline underline-offset-2">
                  {ctas.londonPilot.label}
                </Link>
              </p>
            </div>

            <div id="join-form" className="scroll-mt-24 border-t-2 border-ink-900 bg-white p-6 sm:p-8 lg:self-start">
              <h2 className="sr-only">{modelsPage.formHeading}</h2>
              <ModelForm />
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
