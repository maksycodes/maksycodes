"use client";

import { trackEvent } from "@/lib/analytics";
import type { aboutPage } from "@/content/about";

type Video = (typeof aboutPage)["treatmentStory"]["video"];

// The iframe itself carries autoplay=0, so TikTok's player loads and shows
// its own paused preview/controls straight away, without actually playing
// the video until the visitor presses play. `loading="lazy"` defers the
// actual network request until the embed is close to entering view, so it
// still doesn't fire for a visitor who never scrolls this far.
export function TikTokEmbed({ video }: { video: Video }) {
  return (
    <div className="mx-auto flex w-full max-w-[280px] flex-col gap-3">
      <div
        className="relative w-full overflow-hidden rounded-2xl bg-ink-900"
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
      >
        <iframe
          src={video.embedSrc}
          title="Amaka's first chemical peel, from her personal archives"
          className="h-full w-full"
          allow="encrypted-media; picture-in-picture"
          loading="lazy"
        />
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
