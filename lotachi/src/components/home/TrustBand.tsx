import Image from "next/image";
import Link from "next/link";
import { founderHome, modelCareStrip } from "@/content/home";
import { Container } from "../ui/Container";

// Who is behind LOTACHI, and the standard providers agree to: two short
// statements side by side, each linking to the full page (/about,
// /standards). Replaces the separate founder strip and Model Care strip.
// Phones show the founder only.
function MoreLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent-dark underline decoration-accent-dark/40 underline-offset-4 hover:decoration-accent-dark"
    >
      {label}
      <span aria-hidden="true">→</span>
    </Link>
  );
}

export function TrustBand() {
  return (
    <section aria-label="Who's behind LOTACHI" className="border-t border-ink-100">
      <Container className="grid gap-8 py-10 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-ink-100 sm:py-12">
        <div className="flex gap-4 sm:pr-10">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full sm:h-20 sm:w-20">
            <Image src={founderHome.photo.src} alt={founderHome.photo.alt} fill sizes="80px" className="object-cover" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-medium leading-snug text-ink-900">{founderHome.heading}</h2>
            <p className="mt-2 text-sm text-ink-600">{founderHome.body}</p>
            <MoreLink href={founderHome.cta.href} label={founderHome.cta.label} />
          </div>
        </div>

        {/* Hidden on phones at the founder's request (19 Dec); the standard
            stays one tap away in the footer and the About us menu. */}
        <div className="hidden sm:block sm:pl-10">
          <h2 className="font-serif text-2xl font-medium leading-snug text-ink-900">{modelCareStrip.heading}</h2>
          <p className="mt-2 text-sm text-ink-600">{modelCareStrip.body}</p>
          <MoreLink href={modelCareStrip.cta.href} label={modelCareStrip.cta.label} />
        </div>
      </Container>
    </section>
  );
}
