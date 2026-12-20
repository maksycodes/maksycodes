import Link from "next/link";
import { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

// Square corners (2px), no shadows or gradients: per the design system.
// Semibold labels (20 Dec) so action buttons read as stronger than nav links.
const base =
  "inline-flex min-h-[44px] items-center justify-center rounded-[2px] px-6 py-3 text-sm font-semibold transition-all duration-200 ease-out focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 motion-safe:active:scale-[0.97] disabled:hover:translate-y-0";

// Berry is the single action colour (design system: "Components":
// Join free / Join free · on cherry). "accent" is kept as an alias of
// "primary" for existing call sites.
const variants = {
  primary: "bg-accent text-paper hover:bg-accent-dark",
  accent: "bg-accent text-paper hover:bg-accent-dark",
  outline: "border border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-paper",
  // For a solid button placed on an ink-900 (black cherry) surface, e.g. the
  // closing CTA band: "Join free · on cherry" switches the fill to blush.
  inverse: "bg-blush text-ink-900 hover:bg-paper",
  // A secondary (non-filled) button for a dark surface; "outline" above
  // uses ink-coloured borders/text, which is invisible on an ink background.
  "outline-inverse": "border border-paper text-paper hover:bg-paper hover:text-ink-900",
};

type Variant = keyof typeof variants;

function isExternalHref(href: string) {
  return href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
}

export function LinkButton({
  variant = "primary",
  className = "",
  href,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; href: string }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  if (isExternalHref(href)) {
    return <a href={href} className={classes} {...props} />;
  }
  return <Link href={href} className={classes} {...props} />;
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
