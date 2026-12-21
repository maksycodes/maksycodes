import type { Metadata } from "next";
import { Instrument_Sans, Bodoni_Moda } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/content/global";
import { UtmCapture } from "@/components/UtmCapture";
import { GA4Loader } from "@/components/GA4Loader";
import { CookieConsent } from "@/components/CookieConsent";
import { ViewTransitions } from "@/components/ViewTransitions";
import { JsonLd } from "@/components/JsonLd";
import { siteStructuredData } from "@/lib/structuredData";

// Body/UI typeface, per the approved editorial concept's design system.
// Kept in the same CSS variable as before so every existing font-sans
// usage sitewide picks it up unchanged.
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

// Display serif: Bodoni Moda, with a genuine italic used for one emphasis
// word per headline. Same CSS variable as before, so every existing
// font-serif usage sitewide picks it up.
const fraunces = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const siteUrl = `https://${siteConfig.domain}`;
const isNonProductionDeployment = process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name}: ${siteConfig.tagline}`,
    template: `%s: ${siteConfig.name}`,
  },
  description: siteConfig.description,
  // Vercel previews send an X-Robots-Tag: noindex header; this is a second,
  // in-page guard. Keyed on "preview"/"development" rather than "not
  // production", so production can never be noindexed by a missing variable.
  robots: isNonProductionDeployment ? { index: false, follow: false } : undefined,
  openGraph: {
    title: `${siteConfig.name}: ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteUrl,
    siteName: siteConfig.name,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name}: ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  icons: {
    // The SVG is the main favicon: it swaps the ring to ivory in dark mode.
    // favicon.ico (16/32/48, on an ivory tile so it stays legible on dark
    // tab bars) is the fallback for browsers without SVG favicons. Its
    // sizes must not be "any", or Chrome picks it over the SVG.
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${instrumentSans.variable} ${fraunces.variable}`}>
      <body className="font-sans grain">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <JsonLd data={siteStructuredData} />
        <UtmCapture />
        <ViewTransitions />

        {/*
          GA4Loader only injects the GA4 script once analytics consent is
          actually granted (stored from a prior visit, or granted live via
          CookieConsent below); see components/GA4Loader.tsx and
          lib/consent.ts. Nothing Google-related loads before that, not even
          a cookieless ping.
        */}
        <GA4Loader />

        <CookieConsent />

        {children}
      </body>
    </html>
  );
}
