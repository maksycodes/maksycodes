import type { Config } from "tailwindcss";

// LOTACHI brand tokens: the approved "editorial, warm, clear" system —
// warm ivory ground, black cherry for type/menu/CTA band, berry as the
// single action colour (never used as body text), blush reserved only
// for the Chi·Chi community section. Contrast on ivory: black cherry
// 15.2:1, cherry soft 8.5:1, berry 5.7:1; white on berry 6.2:1. On black
// cherry, accents switch to blush (10.6:1) — berry is never used for
// text there. See src/components/ui/Button.tsx for the pairing rule.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#2E1A22",
          50: "#F3EAE0",
          100: "#DFD5CD",
          200: "#C0B4AF",
          300: "#A09390",
          // Darkened from the straight interpolation (#857676) so this
          // step — used site-wide for muted/secondary text on paper and
          // paper-muted backgrounds — clears WCAG AA 4.5:1 (was ~3.6–4.0:1,
          // caught by an axe-core audit). Darker text on ink-900 is never
          // the right fix for a dark surface — see MarketOpportunitySection
          // and EmailCaptureForm's dark variant, which use ink-300 instead.
          400: "#756667",
          500: "#6D5D5F",
          600: "#5A4148",
          700: "#4D3A3F",
          800: "#3E2B31",
          900: "#2E1A22",
        },
        paper: {
          DEFAULT: "#FBF6EF",
          muted: "#F3EAE0",
        },
        accent: {
          DEFAULT: "#A8395A",
          light: "#C45E7B",
          dark: "#8E2D4B",
        },
        // Reserved only for the Chi·Chi community moment — never a
        // general-purpose light tint. See the design-system note above.
        blush: {
          DEFAULT: "#EBC9C6",
          light: "#F7E6E3",
        },
        rule: "#E3D6CC",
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
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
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
