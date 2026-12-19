import Image from "next/image";
import { chiChiDictionary } from "@/content/home";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";
import { ChiChiWordReveal } from "./ChiChiWordReveal";

// A dictionary-entry treatment for the community name: blush is reserved
// for exactly this section (see tailwind.config.ts), nowhere else.
export function ChiChiDictionary() {
  return (
    <section aria-label={chiChiDictionary.eyebrow} className="bg-blush">
      <Container className="py-12 sm:py-16">
        <div className="flex items-baseline justify-between gap-4 border-b border-ink-900/15 pb-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark">{chiChiDictionary.eyebrow}</p>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-700">{chiChiDictionary.dictionaryLabel}</p>
        </div>

        {/* Capped at ~250px on desktop rather than scaling further at
            larger breakpoints; any bigger and the word stops reading as
            a dictionary headword and starts crowding the definitions
            below it. */}
        <p className="mt-6 font-serif text-7xl italic leading-none text-ink-900 sm:text-[160px] lg:text-[250px]">
          <ChiChiWordReveal word={chiChiDictionary.word} />
        </p>
        <p className="mt-3 text-sm text-ink-600">
          <span className="italic">{chiChiDictionary.ipa}</span> <span className="italic">{chiChiDictionary.partOfSpeech}</span>{" "}
          {chiChiDictionary.pluralNote}
        </p>

        <div className="mt-8 grid gap-6 border-t border-ink-900/15 pt-6 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-ink-900/15">
          {chiChiDictionary.definitions.map((definition) => (
            <div key={definition} className="sm:pr-6">
              <span className="font-serif text-lg italic text-accent-dark">1</span>
              <p className="mt-1 text-ink-900">{definition}</p>
            </div>
          ))}
          <div className="sm:pl-6">
            <p className="font-serif italic leading-snug text-ink-700">“{chiChiDictionary.quote}”</p>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 border-t border-ink-900/15 pt-6 sm:grid-cols-2 sm:gap-6">
          {chiChiDictionary.usageNotes.map((note) => (
            <div key={note.label}>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark">Usage note · {note.label}</dt>
              <dd className="mt-1 text-sm text-ink-800">{note.body}</dd>
            </div>
          ))}
        </dl>

        {/* Four equal-size 3:4 photos in a single row, every second one
            offset down ~36px on tablet/desktop; a plain 2x2 grid on
            mobile. */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:items-start sm:gap-4">
          {chiChiDictionary.photos.map((photo, index) => (
            <div
              key={photo.src}
              className={`relative aspect-[3/4] overflow-hidden ${index % 2 === 1 ? "sm:mt-9" : ""}`}
            >
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>

        <LinkButton href={chiChiDictionary.cta.href} variant="primary" className="mt-8">
          {chiChiDictionary.cta.label}
        </LinkButton>
      </Container>
    </section>
  );
}
