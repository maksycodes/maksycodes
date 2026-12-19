import Image from "next/image";
import { LinkButton } from "./Button";

// Colour-blocked conversion panels: one per audience (Chi Chi, London pilot
// provider, brand...). They replace the old border-top text-link pairs, which
// read as footer navigation rather than a call to action. Palette only:
// berry (accent), black cherry (ink-900) and blush. No new colours.
export type Pathway = {
  tone: "berry" | "cherry" | "blush";
  eyebrow?: string;
  heading: string;
  body: string;
  items?: string[];
  cta: { label: string; href: string };
  secondary?: { label: string; href: string };
  note?: string;
  photo?: { src: string; alt: string };
};

const tones = {
  berry: {
    panel: "bg-accent text-paper",
    eyebrow: "text-paper",
    body: "text-paper",
    note: "text-paper",
    rule: "border-paper/40",
    primary: "inverse" as const,
    secondary: "outline-inverse" as const,
  },
  cherry: {
    panel: "bg-ink-900 text-paper",
    eyebrow: "text-blush",
    body: "text-ink-200",
    note: "text-ink-200",
    rule: "border-paper/25",
    primary: "inverse" as const,
    secondary: "outline-inverse" as const,
  },
  blush: {
    panel: "bg-blush text-ink-900",
    eyebrow: "text-ink-900",
    body: "text-ink-900",
    note: "text-ink-900",
    rule: "border-ink-900/25",
    primary: "primary" as const,
    secondary: "outline" as const,
  },
};

export function PathwayPanels({ pathways, headingLevel = 2 }: { pathways: Pathway[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const cols = pathways.length >= 3 ? "lg:grid-cols-3" : "sm:grid-cols-2";
  return (
    <div className={`grid grid-cols-1 gap-4 sm:gap-5 ${cols}`}>
      {pathways.map((p) => {
        const t = tones[p.tone];
        return (
          <article key={p.heading} className={`flex flex-col overflow-hidden rounded-[2px] ${t.panel}`}>
            {p.photo && (
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={p.photo.src}
                  alt={p.photo.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex flex-1 flex-col px-6 py-8 sm:px-9 sm:py-10">
              {p.eyebrow && (
                <p className={`text-xs font-medium uppercase tracking-[0.16em] ${t.eyebrow}`}>{p.eyebrow}</p>
              )}
              <Heading
                className={`font-serif text-3xl font-medium leading-[1.08] tracking-tight sm:text-[2.5rem] ${
                  p.eyebrow ? "mt-3" : ""
                }`}
              >
                {p.heading}
              </Heading>
              <p className={`mt-4 max-w-[42ch] ${t.body}`}>{p.body}</p>
              {p.items && (
                <ul className={`mt-5 divide-y border-y text-sm ${t.rule} ${t.body}`}>
                  {p.items.map((item) => (
                    <li key={item} className={`py-2.5 ${t.rule}`}>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-auto pt-8">
                <div className="flex flex-wrap gap-3">
                  <LinkButton href={p.cta.href} variant={t.primary}>
                    {p.cta.label}
                    <span aria-hidden="true" className="ml-2">
                      →
                    </span>
                  </LinkButton>
                  {p.secondary && (
                    <LinkButton href={p.secondary.href} variant={t.secondary}>
                      {p.secondary.label}
                    </LinkButton>
                  )}
                </div>
                {p.note && <p className={`mt-5 border-t pt-4 text-sm ${t.rule} ${t.note}`}>{p.note}</p>}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
