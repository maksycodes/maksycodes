"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import type { aboutPage } from "@/content/about";

type Video = (typeof aboutPage)["treatmentStory"]["video"];

// A click-to-load facade: nothing is requested from TikTok, and no cookie
// or tracking activity from them happens, until the visitor chooses to
// play the video. This is what makes it "consent-aware" and "lightweight"
// rather than an always-on embed.
export function TikTokEmbed({ video }: { video: Video }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="mx-auto flex w-full max-w-[280px] flex-col gap-3">
      <div
        className="relative w-full overflow-hidden rounded-2xl bg-ink-900"
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
      >
        {loaded ? (
          <iframe
            src={video.embedSrc}
            title="Amaka's first chemical peel, from her personal archives"
            className="h-full w-full"
            allow="encrypted-media; picture-in-picture"
            loading="lazy"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setLoaded(true);
              trackEvent("tiktok_embed_played", { placement: "about_page" });
            }}
            className="group flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-b from-ink-700 to-ink-900 px-6 text-center text-paper"
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-paper/15 transition-colors group-hover:bg-paper/25">
              <svg width="20" height="24" viewBox="0 0 20 24" fill="none" aria-hidden="true">
                <path d="M1 1.5v21l18-10.5z" fill="currentColor" />
              </svg>
            </span>
            <span className="text-sm text-paper/80">Tap to watch, loads directly from TikTok</span>
          </button>
        )}
      </div>

      <p className="text-center text-sm text-ink-500">{video.caption}</p>

      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("tiktok_link_clicked", { placement: "about_page" })}
        className="text-center text-sm font-medium text-accent-dark underline underline-offset-2 hover:text-accent"
      >
        View on TikTok ↗
      </a>
    </div>
  );
}
