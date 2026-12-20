"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import type { aboutPage } from "@/content/about";

type Video = (typeof aboutPage)["treatmentStory"]["video"];

// Click to load (legal audit, 20 Dec): nothing is requested from TikTok,
// and so no TikTok cookies can be set, until the visitor chooses to load
// the video. "View on TikTok" stays as the fallback link.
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
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-5 text-center">
            <button
              type="button"
              onClick={() => {
                setLoaded(true);
                trackEvent("tiktok_embed_loaded", { placement: "about_page" });
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-blush px-5 py-3 text-sm font-semibold text-ink-900 hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
            >
              Play the video
            </button>
            <p className="text-xs text-paper/75">Loads from TikTok, which may set its own cookies.</p>
          </div>
        )}
      </div>

      <p className="text-center text-sm text-ink-500">{video.caption}</p>

      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("tiktok_link_clicked", { placement: "about_page" })}
        className="inline-flex min-h-[44px] items-center justify-center text-center text-sm font-medium text-accent-dark underline underline-offset-2 hover:text-accent"
      >
        View on TikTok ↗
      </a>
    </div>
  );
}
