"use client";

import { useState } from "react";
import { siteConfig } from "@/content/global";

// Shown after a successful sign-up (Part 5.6). Prefers the native share
// sheet; where it isn't available (most desktop browsers), falls back to
// copying the site link with a short text confirmation rather than a
// silent no-op.
export function ShareButton({ variant }: { variant: "dark" | "light" }) {
  const [copied, setCopied] = useState(false);
  const url = `https://${siteConfig.domain}`;

  async function handleShare() {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: siteConfig.name,
          text: "I just joined LOTACHI: free and discounted beauty treatments for practitioners in training. We launch in an area once 1,000 people there join — join me and help bring it near you.",
          url,
        });
      } catch {
        // User dismissed the native share sheet: nothing to recover from.
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard access denied or unavailable: no further fallback.
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleShare}
        className={`inline-flex min-h-[44px] items-center justify-center rounded-[2px] border px-4 py-2 text-sm font-medium transition-colors ${
          variant === "dark"
            ? "border-ink-600 text-paper hover:bg-ink-800"
            : "border-ink-200 text-ink-900 hover:bg-paper-muted"
        }`}
      >
        Tell a friend
      </button>
      {copied && (
        <p role="status" className={`mt-2 text-xs ${variant === "dark" ? "text-ink-300" : "text-ink-500"}`}>
          Link copied
        </p>
      )}
    </div>
  );
}
