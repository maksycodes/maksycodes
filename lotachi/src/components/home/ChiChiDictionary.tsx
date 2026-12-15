import Image from "next/image";
import { chiChiDictionary } from "@/content/home";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";

// A dictionary-entry treatment for the community name — blush is reserved
// for exactly this section (see tailwind.config.ts), nowhere else.
export function ChiChiDictionary() {
  return (
    <section aria-label={chiChiDictionary.eyebrow} className="bg-blush">
      <Container className="py-12 sm:py-16">
        <div className="flex items-baseline justify-between gap-4 border-b border-ink-900/15 pb-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark">{chiChiDictionary.eyebrow}</p>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">{chiChiDictionary.dictionaryLabel}</p>
        </div>

        <p className="mt-6 font-serif text-7xl italic leading-none text-ink-900 sm:text-8xl lg:text-9xl">{chiChiDictionary.word}</p>
        <p className="mt-3 text-sm text-ink-600">
          <span className="italic">{chiChiDictionary.ipa}</span> <span className="italic">{chiChiDictionary.partOfSpeech}</span>{" "}
          {chiChiDictionary.pluralNote}
        </p>

        <div className="mt-8 grid gap-6 border-t border-ink-900/15 pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ink-900/15">
          {chiChiDictionary.definitions.map((definition, index) => (
            <div key={definition} className="sm:px-6 sm:first:pl-0">
              <span className="font-serif text-lg italic text-accent-dark">{index + 1}</span>
              <p className="mt-1 text-ink-900">{definition}</p>
            </div>
          ))}
          <div className="sm:px-6">
            <p className="font-serif italic leading-snug text-ink-700">“{chiChiDictionary.quote}”</p>
          </div>
        </div>

        {/* A single-row, 4-column masonry: each column holds one photo at
            its own aspect ratio, staggered downward with a fixed margin-top
            (align-items: start) rather than spanning grid rows — a
            row-span-based layout here produces irregular auto-placement
            gaps once columns have mixed spans, so a plain staggered single
            row is the robust way to get the editorial "falling" look. */}
        <div className="mt-10 grid grid-cols-2 items-start gap-2 sm:grid-cols-[5fr_3fr_4fr_3fr] sm:gap-3 lg:gap-4">
          <div className="relative aspect-[3/4] overflow-hidden sm:aspect-[4/5]">
            <Image
              src="/home/audience-chi-chis.jpg"
              alt="A group of Chi Chis laughing together"
              fill
              sizes="(min-width: 640px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative mt-10 aspect-[3/4] overflow-hidden sm:mt-[110px] lg:mt-40">
            <Image
              src="/home/opportunity-balayage.jpg"
              alt="A Chi Chi smiling during her treatment"
              fill
              sizes="(min-width: 640px) 15vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden sm:aspect-square sm:mt-9">
            <Image
              src="/home/opportunity-chemical-peel.jpg"
              alt="A Chi Chi receiving a facial treatment"
              fill
              sizes="(min-width: 640px) 20vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative mt-10 aspect-[3/4] overflow-hidden sm:mt-[150px] lg:mt-[220px]">
            <Image
              src="/home/opportunity-lip-filler.jpg"
              alt="A Chi Chi receiving a supervised treatment from a gloved practitioner"
              fill
              sizes="(min-width: 640px) 15vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <LinkButton href={chiChiDictionary.cta.href} variant="primary" className="mt-8">
          {chiChiDictionary.cta.label}
        </LinkButton>
        <p className="mt-4 max-w-[60ch] text-sm text-ink-700">{chiChiDictionary.ctaNote}</p>
      </Container>
    </section>
  );
}
