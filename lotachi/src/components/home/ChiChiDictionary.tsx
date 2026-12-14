import Image from "next/image";
import { chiChiDictionary } from "@/content/home";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";

// A dictionary-entry treatment for the community name — blush is reserved
// for exactly this section (see tailwind.config.ts), nowhere else.
export function ChiChiDictionary() {
  return (
    <section aria-label={chiChiDictionary.eyebrow} className="bg-blush">
      <Container className="grid gap-8 py-12 sm:grid-cols-2 sm:items-center sm:gap-12 sm:py-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark">{chiChiDictionary.eyebrow}</p>
          <p className="mt-2 font-serif text-6xl italic leading-none text-ink-900 sm:text-7xl">{chiChiDictionary.word}</p>
          <p className="mt-3 text-sm text-ink-600">
            <span className="italic">{chiChiDictionary.ipa}</span> <span className="italic">{chiChiDictionary.partOfSpeech}</span>{" "}
            {chiChiDictionary.pluralNote}
          </p>
          <ol className="mt-5 flex flex-col gap-4">
            {chiChiDictionary.definitions.map((definition, index) => (
              <li key={definition} className="flex gap-3">
                <span className="font-serif text-lg italic text-accent-dark">{index + 1}</span>
                <p className="text-ink-900">{definition}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 font-serif italic text-ink-700">“{chiChiDictionary.quote}”</p>

          <LinkButton href={chiChiDictionary.cta.href} variant="primary" className="mt-6">
            {chiChiDictionary.cta.label}
          </LinkButton>
          <p className="mt-4 max-w-[46ch] text-sm text-ink-700">{chiChiDictionary.ctaNote}</p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2 row-span-2 aspect-square overflow-hidden">
            <Image
              src="/home/audience-chi-chis.jpg"
              alt="A group of Chi Chis laughing together"
              width={1200}
              height={800}
              sizes="(min-width: 640px) 34vw, 68vw"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="aspect-square overflow-hidden">
            <Image
              src="/home/opportunity-microneedling.jpg"
              alt="A Chi Chi receiving a supervised treatment"
              width={1200}
              height={1800}
              sizes="(min-width: 640px) 17vw, 34vw"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="aspect-square overflow-hidden">
            <Image
              src="/home/opportunity-lip-filler.jpg"
              alt="A Chi Chi receiving a supervised treatment from a gloved practitioner"
              width={1323}
              height={1800}
              sizes="(min-width: 640px) 17vw, 34vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
