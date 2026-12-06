// A lightweight, bounded heuristic for "is this registration likely inside
// LOTACHI's initial pilot area (Greater London)?" — used only to choose
// which success-message variant a registration form shows, never to gate
// or restrict who can register. Deliberately not a full postcode/geocoding
// lookup: that would be real operational complexity this pre-launch stage
// doesn't need. Matches on either a known Greater London outward-postcode
// prefix, or the word "london" appearing in the town/city field.
const LONDON_POSTCODE_PREFIXES = [
  "E", "EC", "N", "NW", "SE", "SW", "W", "WC",
  "BR", "CR", "DA", "EN", "HA", "IG", "KT", "RM", "SM", "TW", "UB", "WD",
];

export function isLikelyPilotArea(country: string, city: string, postcode: string): boolean {
  if (country !== "GB") return false;

  const normalisedPostcode = postcode.trim().toUpperCase();
  const prefixMatch = normalisedPostcode.match(/^([A-Z]{1,2})\d/);
  if (prefixMatch && LONDON_POSTCODE_PREFIXES.includes(prefixMatch[1])) return true;

  return /london/i.test(city);
}
