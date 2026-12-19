import { NextRequest, NextResponse } from "next/server";
import cities from "all-the-cities";
import { countries } from "@/content/countries";

// Server-only: `all-the-cities` (MIT, derived from GeoNames' public gazetteer)
// decodes a ~135k-row dataset into memory once per warm server instance. It's
// never imported by a client component, so none of that data reaches the
// browser bundle: only the small, filtered JSON response for one request.
type City = {
  cityId: number;
  name: string;
  country: string;
  adminCode: string;
  population: number;
  loc: { coordinates: [number, number] };
};

const countryNames = new Map(countries.map((c) => [c.code, c.name]));

// Grouping by country lazily, once, keeps repeat requests fast without
// re-scanning all ~135k rows per lookup.
let byCountry: Map<string, City[]> | null = null;
function getCitiesForCountry(countryCode: string): City[] {
  if (!byCountry) {
    byCountry = new Map();
    for (const city of cities as City[]) {
      const bucket = byCountry.get(city.country);
      if (bucket) bucket.push(city);
      else byCountry.set(city.country, [city]);
    }
  }
  return byCountry.get(countryCode) ?? [];
}

function normalise(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

// Most GeoNames admin1 codes are plain alphabetic abbreviations worth
// surfacing (US states, UK home nations, Canadian provinces); many others are
// just numeric region IDs that would read as noise in a suggestion list, so
// those are left out of the display label rather than shown as-is. The
// common ones are spelled out in full ("Georgia", not "GA"), so a stored
// region is readable on its own.
const US_STATES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado",
  CT: "Connecticut", DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia",
  HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky",
  LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota",
  MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire",
  NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota",
  OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island",
  SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont",
  VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};
const UK_NATIONS: Record<string, string> = { ENG: "England", SCT: "Scotland", WLS: "Wales", NIR: "Northern Ireland" };

function regionLabel(countryCode: string, adminCode: string): string | null {
  if (countryCode === "US" && US_STATES[adminCode]) return US_STATES[adminCode];
  if (countryCode === "GB" && UK_NATIONS[adminCode]) return UK_NATIONS[adminCode];
  return /^[A-Za-z]/.test(adminCode) ? adminCode : null;
}

const RESULT_LIMIT = 12;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const country = (searchParams.get("country") ?? "").toUpperCase();
  const query = normalise(searchParams.get("q") ?? "");

  if (!country || !countryNames.has(country)) {
    return NextResponse.json({ results: [] });
  }

  const pool = getCitiesForCountry(country);
  const countryName = countryNames.get(country) ?? country;

  let matches: City[];
  if (!query) {
    matches = pool;
  } else {
    matches = pool.filter((city) => normalise(city.name).includes(query));
  }

  matches = [...matches]
    .sort((a, b) => {
      if (query) {
        const aStarts = normalise(a.name).startsWith(query) ? 0 : 1;
        const bStarts = normalise(b.name).startsWith(query) ? 0 : 1;
        if (aStarts !== bStarts) return aStarts - bStarts;
      }
      return b.population - a.population;
    })
    .slice(0, RESULT_LIMIT);

  const results = matches.map((city) => {
    const region = regionLabel(city.country, city.adminCode);
    return {
      id: String(city.cityId),
      name: city.name,
      region,
      // The raw GeoNames admin1 code, kept so a stored record can be
      // matched back to the gazetteer later.
      regionCode: city.adminCode || null,
      countryCode: city.country,
      countryName,
      sublabel: region ? `${region}, ${countryName}` : countryName,
      latitude: city.loc.coordinates[1],
      longitude: city.loc.coordinates[0],
    };
  });

  return NextResponse.json({ results });
}
