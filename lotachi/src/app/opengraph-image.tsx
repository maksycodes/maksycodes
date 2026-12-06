import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/content/global";

// One shared branded preview image for every page that doesn't define its
// own opengraph-image — Next.js cascades a root-level file like this to
// every nested route. Built with ImageResponse so it's generated at
// request time rather than needing a static asset; the logo itself is
// read from disk and embedded as a data URI, so this never depends on an
// external font fetch (the next/font Google Fonts flake this codebase
// already works around in layout.tsx doesn't apply here).
export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // The real horizontal logo lockup (mark + wordmark), not live text: the
  // wordmark's typography is a custom logotype, not a web font, so
  // ImageResponse's built-in fallback font couldn't reproduce it. Reusing
  // this asset also keeps the image's content compact and centered with
  // generous safe margin on every side — messaging apps generate their own
  // small preview thumbnail from this image by cropping it (not scaling to
  // fit), often quite aggressively towards a square, so a tight crop still
  // shows the complete logo instead of a cut-off sentence or half a mark.
  const logo = await readFile(join(process.cwd(), "public/brand/lotachi-horizontal-colour.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#EFE7DA",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={700} height={166} alt="" />
      </div>
    ),
    { ...size },
  );
}
