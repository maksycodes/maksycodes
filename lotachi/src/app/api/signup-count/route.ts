import { NextResponse } from "next/server";
import { head, put } from "@vercel/blob";

// Powers the homepage's live Chi Chi counter from a small JSON blob in
// Vercel Blob storage, instead of Formspree's Submissions API (which needs
// a paid Formspree plan). GET returns the count; POST increments it by one
// and is called client-side right after a successful Formspree submission
// (see ModelForm.tsx). Needs a Blob store created in the Vercel dashboard
// and connected to this project — see .env.example and the README.
//
// This is a simple read-modify-write, not an atomic increment: two
// submissions landing in the same instant could race and one increment
// could be lost. Formspree's own submission endpoint has no stronger
// protection against duplicate/spam calls either, so this isn't a
// regression — just not worth building compare-and-swap logic for a
// pilot-scale waitlist counter.

const BLOB_PATH = "signup-count.json";

async function readCount(): Promise<number> {
  const blob = await head(BLOB_PATH);
  const response = await fetch(blob.url, { cache: "no-store" });
  if (!response.ok) throw new Error(`Blob fetch failed with status ${response.status}`);
  const data = await response.json();
  return typeof data.count === "number" ? data.count : 0;
}

async function writeCount(count: number): Promise<void> {
  await put(BLOB_PATH, JSON.stringify({ count }), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

export async function GET() {
  try {
    const count = await readCount();
    if (count <= 0) {
      // Hide rather than show "0" — same rule as when the count can't load.
      return NextResponse.json({ error: "No signups yet" }, { status: 404 });
    }
    return NextResponse.json({ count });
  } catch {
    return NextResponse.json({ error: "Unavailable" }, { status: 502 });
  }
}

export async function POST() {
  try {
    let current = 0;
    try {
      current = await readCount();
    } catch {
      current = 0; // first-ever increment — blob doesn't exist yet
    }
    const next = current + 1;
    await writeCount(next);
    return NextResponse.json({ count: next });
  } catch {
    // Non-critical — the sign-up itself already succeeded via Formspree.
    return NextResponse.json({ error: "Unavailable" }, { status: 502 });
  }
}

// One-off admin reset, added to clear out test submissions made while
// building the forms. Gated by a throwaway token (not a real secret store)
// since this handler is removed again in the very next commit once used.
const RESET_TOKEN = "C76w_NA3rb01aBfLn0cFP_U0CTk2jR5i";

export async function DELETE(request: Request) {
  const params = new URL(request.url).searchParams;
  const token = params.get("token");
  if (token !== RESET_TOKEN) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const requested = Number(params.get("count"));
  const count = Number.isFinite(requested) && requested >= 0 ? Math.floor(requested) : 0;
  await writeCount(count);
  return NextResponse.json({ count });
}
