import Image from "next/image";
import { chiChiDictionary } from "@/content/home";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";
import { ChiChiWordReveal } from "./ChiChiWordReveal";

// The dictionary entry for the community name, in short form: headword,
// pronunciation, the founder's definition, four portraits and the CTA.
// Blush is reserved for exactly this section (see tailwind.config.ts).
// Phones: one column, the portraits in a single row of four. lg: the entry
// on the left, the portraits (every second one offset) on the right.
export function ChiChiDictionary() {
  return (
    <section aria-label={chiChiDictionary.eyebrow} className="bg-blush">
      <Container className="py-10 sm:py-14">
        <div className="flex items-baseline justify-between gap-4 border-b border-ink-900/15 pb-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark">{chiChiDictionary.eyebrow}</p>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-700">{chiChiDictionary.dictionaryLabel}</p>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-serif text-6xl italic leading-none text-ink-900 sm:text-8xl lg:text-[136px]">
              <ChiChiWordReveal word={chiChiDictionary.word} />
            </p>
            <p className="mt-3 text-sm text-ink-600">
              <span className="italic">{chiChiDictionary.ipa}</span> <span className="italic">{chiChiDictionary.partOfSpeech}</span>{" "}
              {chiChiDictionary.pluralNote}
            </p>
            <p className="mt-5 flex max-w-[52ch] gap-3 border-t border-ink-900/15 pt-5 text-ink-900 sm:text-lg">
              <span aria-hidden="true" className="font-serif text-lg italic text-accent-dark">
                1
              </span>
              <span>{chiChiDictionary.definition}</span>
            </p>
            {/* Dictionary-style usage note: not fashion or commercial modelling. */}
            <p className="mt-3 max-w-[52ch] pl-6 text-sm italic text-ink-600">{chiChiDictionary.usageNote}</p>
            <LinkButton href={chiChiDictionary.cta.href} variant="primary" className="mt-6">
              {chiChiDictionary.cta.label}
            </LinkButton>
          </div>

          <div className="grid grid-cols-4 items-start gap-2 sm:gap-3 lg:col-span-5">
            {chiChiDictionary.photos.map((photo, index) => (
              <div key={photo.src} className={`relative aspect-[3/4] overflow-hidden ${index % 2 === 1 ? "mt-5 lg:mt-8" : ""}`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 10vw, 25vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
