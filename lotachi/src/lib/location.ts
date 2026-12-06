// A lightweight, bounded heuristic for "is this registration likely inside
// LOTACHI's initial pilot area (Greater London and the surrounding
// commuter area)?" — used only to choose which success-message variant a
// registration form shows, never to gate or restrict who can register.
// Deliberately not a full postcode/geocoding lookup: that would be real
// operational complexity this pre-launch stage doesn't need.
const LONDON_POSTCODE_PREFIXES = [
  "E", "EC", "N", "NW", "SE", "SW", "W", "WC",
  "BR", "CR", "DA", "EN", "HA", "IG", "KT", "RM", "SM", "TW", "UB", "WD",
];

const LONDON_LATITUDE = 51.5074;
const LONDON_LONGITUDE = -0.1278;
const PILOT_RADIUS_KM = 60; // Greater London plus a typical home-counties commute

function haversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const earthRadiusKm = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function isLikelyPilotArea(
  country: string,
  city: string,
  postcode: string,
  coordinates?: { latitude: number; longitude: number } | null,
): boolean {
  if (country !== "GB") return false;

  // A city picked from search results carries real coordinates — the most
  // reliable signal available without a full geocoding lookup.
  if (coordinates) {
    return haversineDistanceKm(coordinates.latitude, coordinates.longitude, LONDON_LATITUDE, LONDON_LONGITUDE) <= PILOT_RADIUS_KM;
  }

  const normalisedPostcode = postcode.trim().toUpperCase();
  const prefixMatch = normalisedPostcode.match(/^([A-Z]{1,2})\d/);
  if (prefixMatch && LONDON_POSTCODE_PREFIXES.includes(prefixMatch[1])) return true;

  return /london/i.test(city);
}
