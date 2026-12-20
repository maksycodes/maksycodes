import Image from "next/image";
import Link from "next/link";
import { hero } from "@/content/home";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";

// Mobile-first: the text (badge, headline, benefit, CTA, status) comes
// before the photo, and the photo is capped at a modest height on phones so
// the CTA and the pre-launch status land in the first screen. On sm+ the
// two sit side by side, with the badge overlaid on the photo. One
// photograph only (founder audit, 19 Dec).
export function Hero() {
  return (
    <section aria-label="Introduction">
      <Container className="grid gap-7 pb-8 pt-7 sm:grid-cols-2 sm:items-center sm:gap-10 sm:pb-10 sm:pt-12 lg:gap-16">
        <div>
          <p className="inline-flex items-center rounded-sm bg-ink-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-paper sm:hidden">
            {hero.badge}
          </p>
          <h1 className="mt-3 max-w-[18ch] font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-ink-900 sm:mt-0 sm:text-5xl lg:text-6xl">
            {hero.headlineLines.map((line, index) => (
              <span key={line} className={index === hero.headlineEmphasisIndex ? "italic text-accent" : undefined}>
                {line}
                {index < hero.headlineLines.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-[46ch] text-base text-ink-600 sm:text-lg">{hero.explainer}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5" aria-label="Before you register">
            {hero.reassurances.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-accent">
                  <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>

          {/* The id is what StickyMobileJoinBar watches. */}
          <div id="hero-join-form" className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <LinkButton href={hero.ctaModel.href} variant="primary">
              {hero.ctaModel.label}
            </LinkButton>
            <Link
              href={hero.secondary.href}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink-900 underline decoration-ink-900/30 underline-offset-4 hover:decoration-ink-900"
            >
              {hero.secondary.label}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="mt-4 max-w-[46ch] border-t border-ink-900/10 pt-3">
            <p className="text-sm font-semibold text-ink-900">{hero.demand}</p>
            <p className="mt-1 text-sm text-ink-500">{hero.note}</p>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-sm motion-safe:animate-rise-in [animation-delay:120ms]">
          <div className="relative h-[220px] w-full overflow-hidden rounded-sm sm:h-[460px] lg:h-[580px]">
            <Image
              src={hero.photo.src}
              alt={hero.photo.alt}
              width={hero.photo.width}
              height={hero.photo.height}
              priority
              sizes="(min-width: 640px) 50vw, 100vw"
              className="h-full w-full object-cover object-[50%_48%] sm:object-center"
            />
          </div>
          <p className="absolute bottom-4 right-4 hidden rounded-sm bg-paper px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-ink-900 sm:inline-flex sm:items-center">
            {hero.badge}
          </p>
        </div>
      </Container>
    </section>
  );
}
