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

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
          <div className="relative col-span-2 aspect-[2/1] overflow-hidden sm:col-span-2 sm:row-span-2 sm:aspect-square">
            <Image
              src="/home/audience-chi-chis.jpg"
              alt="A group of Chi Chis laughing together"
              fill
              sizes="(min-width: 640px) 34vw, 68vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden">
            <Image
              src="/home/opportunity-balayage.jpg"
              alt="A Chi Chi smiling during her treatment"
              fill
              sizes="(min-width: 640px) 17vw, 34vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden sm:row-span-2 sm:aspect-[1/2]">
            <Image
              src="/home/opportunity-chemical-peel.jpg"
              alt="A Chi Chi receiving a facial treatment"
              fill
              sizes="(min-width: 640px) 17vw, 34vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden">
            <Image
              src="/home/opportunity-microneedling.jpg"
              alt="A Chi Chi receiving a supervised treatment"
              fill
              sizes="(min-width: 640px) 17vw, 34vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden sm:row-span-2 sm:aspect-[1/2]">
            <Image
              src="/home/opportunity-lip-filler.jpg"
              alt="A Chi Chi receiving a supervised treatment from a gloved practitioner"
              fill
              sizes="(min-width: 640px) 17vw, 34vw"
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
