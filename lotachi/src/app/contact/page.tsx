import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { contactPage } from "@/content/contact";
import { siteConfig } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = pageMetadata("/contact", contactPage.metaTitle, contactPage.metaDescription);

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Contact" containerClassName="pt-10 sm:pt-14">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div>
              <h1 className="font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
                {contactPage.heading}
              </h1>
              <p className="mt-5 text-ink-600">{contactPage.body}</p>

              <div className="mt-8 flex flex-col gap-6 border-t border-rule pt-8 sm:flex-row sm:gap-12">
                <div>
                  <p className="text-sm text-ink-400">General enquiries</p>
                  <a
                    href={`mailto:${siteConfig.emails.general}`}
                    className="mt-1 block py-1.5 font-serif text-2xl font-medium text-ink-900 hover:text-accent"
                  >
                    {siteConfig.emails.general}
                  </a>
                </div>
                <div>
                  <p className="text-sm text-ink-400">Provider enquiries</p>
                  <a
                    href={`mailto:${siteConfig.emails.providers}`}
                    className="mt-1 block py-1.5 font-serif text-2xl font-medium text-ink-900 hover:text-accent"
                  >
                    {siteConfig.emails.providers}
                  </a>
                </div>
              </div>

              <div id="partnerships" className="mt-10 border-t border-rule pt-6 scroll-mt-24">
                <h2 className="font-serif text-lg font-medium text-ink-900">{contactPage.partnerships.heading}</h2>
                <p className="mt-2 text-sm text-ink-600">{contactPage.partnerships.body}</p>
              </div>

              <div id="feedback" className="mt-6 border-t border-rule pt-6 scroll-mt-24">
                <h2 className="font-serif text-lg font-medium text-ink-900">{contactPage.feedback.heading}</h2>
                <p className="mt-2 text-sm text-ink-600">{contactPage.feedback.body}</p>
              </div>
            </div>

            <div id="contact-form" className="scroll-mt-24 border-t-2 border-ink-900 bg-white p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
