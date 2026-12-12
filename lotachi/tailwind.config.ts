import type { Config } from "tailwindcss";

// LOTACHI brand tokens, from the brand guidelines: Espresso (ink), Soft
// Cream (paper) and Terracotta (accent). Per the guidelines' pairing rule,
// Terracotta is reserved for small accents (links, focus rings, the logo's
// own dot) and must never be used as a full background or button fill —
// solid buttons use ink (Espresso) instead. See src/components/ui/Button.tsx.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#2C1D15",
          50: "#E7DFD2",
          100: "#D8CFC2",
          200: "#BCB2A7",
          300: "#9D9287",
          400: "#7A6E64",
          500: "#63564C",
          600: "#4F4138",
          700: "#403129",
          800: "#34251D",
          900: "#2C1D15",
        },
        paper: {
          DEFAULT: "#FAF5EC",
          muted: "#EFE4D4",
        },
        // DEFAULT is a deeper, dustier blush than the logo's pastel dot —
        // the palest true blush pink fails 4.5:1 text contrast on the cream
        // background, and `accent` is used directly as link/text color
        // sitewide, so this is the darkest shade that still reads as blush.
        // `light` is for decorative-only uses (dot fills, tinted icon
        // backgrounds) where text contrast doesn't apply.
        accent: {
          DEFAULT: "#B14F66",
          light: "#F0C2C6",
          dark: "#8F3C52",
        },
        // Editorial colour-blocking palette, added for the homepage
        // redesign: baby blue as an intentional accent block, alongside the
        // existing ink-900 (chocolate) and paper (cream) tokens above.
        sky: {
          DEFAULT: "#AED4EE",
          ink: "#1D2E3A",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-instrument-sans)",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        serif: ["var(--font-fraunces)", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      maxWidth: {
        content: "72rem",
      },
      keyframes: {
        // The hero's one authored focal entrance — content rises and
        // settles with a confident deceleration curve.
        "rise-in": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // A small dot "arriving" beside the hero badge — echoes the brand
        // mark's own ring-and-approaching-dot motif as a literal gesture
        // of connection, LOTACHI's actual product idea.
        "dot-settle": {
          "0%": { opacity: "0", transform: "translateX(-8px) scale(0.4)" },
          "55%": { opacity: "1" },
          "100%": { opacity: "1", transform: "translateX(0) scale(1)" },
        },
      },
      animation: {
        "rise-in": "rise-in 650ms cubic-bezier(0.16,1,0.3,1) both",
        "dot-settle": "dot-settle 550ms cubic-bezier(0.16,1,0.3,1) 380ms both",
      },
    },
  },
  plugins: [],
};

export default config;
