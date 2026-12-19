import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { LEGAL_LAST_UPDATED, legalPages } from "@/content/legal";

type LegalSection = { heading: string; body?: string; list?: string[]; flag?: string };
type LegalDoc = {
  slug: string;
  heading: string;
  intro?: string;
  summary?: string[];
  sections: LegalSection[];
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Shared layout for the five legal documents: title, a plain-English
// "In short" summary, a linked contents list (sticky on desktop) and the
// full text. Wording lives in src/content/legal.ts and is a placeholder
// pending solicitor review; this layout changes presentation only.
export function LegalPageLayout({ doc }: { doc: LegalDoc }) {
  const sections = doc.sections.map((section) => ({ ...section, id: slugify(section.heading) }));
  const otherDocs = legalPages.filter((page) => page.slug !== doc.slug);

  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel={doc.heading} containerClassName="pt-10 sm:pt-14">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">Legal</p>
            <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-5xl">{doc.heading}</h1>
            <p className="mt-3 text-sm text-ink-500">Last updated: {LEGAL_LAST_UPDATED}</p>
            {doc.intro && <p className="mt-6 text-ink-600">{doc.intro}</p>}
          </div>

          {doc.summary && (
            <div className="mt-8 max-w-3xl bg-paper-muted p-6 sm:p-8">
              <h2 className="font-serif text-xl font-medium text-ink-900">In short</h2>
              <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-ink-700 marker:text-accent">
                {doc.summary.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink-500">This summary is for convenience. The full text below applies.</p>
            </div>
          )}

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <nav aria-label="Contents" className="lg:col-span-4">
              <div className="border-t-2 border-ink-900 pt-4 lg:sticky lg:top-24">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">Contents</h2>
                <ol className="mt-3 flex flex-col gap-1 text-sm">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`} className="inline-block py-1 text-ink-700 hover:text-accent">
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <div className="flex max-w-2xl flex-col gap-8 text-ink-600 lg:col-span-8">
              {sections.map((section) => (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-24">
                  <h2 id={`${section.id}-heading`} className="font-serif text-xl font-medium text-ink-900 sm:text-2xl">
                    {section.heading}
                  </h2>
                  {section.body && <p className="mt-2">{section.body}</p>}
                  {section.list && (
                    <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 marker:text-ink-400">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {/* section.flag holds internal solicitor-review notes; see
                      src/content/legal.ts. Deliberately not rendered here;
                      these are notes for LOTACHI/its advisors, not visitors. */}
                </section>
              ))}

              <div className="border-t border-rule pt-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">Related</h2>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {otherDocs.map((page) => (
                    <li key={page.slug}>
                      <Link href={`/${page.slug}`} className="font-medium text-ink-900 underline underline-offset-4 hover:text-accent">
                        {page.heading}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/standards" className="font-medium text-ink-900 underline underline-offset-4 hover:text-accent">
                      Model Care Standard
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
