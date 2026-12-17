// Local-currency support for provider pricing research. Prices are always
// recorded with an explicit ISO 4217 code, never assumed to be GBP, so an
// international provider answers in the currency they actually charge in.

// Offered in the currency picker. Not exhaustive: anything else can be
// typed via "Other".
export const CURRENCY_OPTIONS = [
  "GBP", "EUR", "USD", "CAD", "AUD", "NZD", "CHF", "SEK", "NOK", "DKK", "PLN",
  "NGN", "GHS", "KES", "ZAR", "AED", "SAR", "INR", "PKR", "SGD", "HKD", "JPY",
  "KRW", "CNY", "BRL", "MXN", "TRY",
] as const;

// Default currency by ISO 3166-1 alpha-2 country code. Used only to
// preselect the picker from the provider's first location; the provider can
// always change it.
const EURO_COUNTRIES = [
  "AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV", "LT",
  "LU", "MT", "NL", "PT", "SK", "SI", "ES",
];

const COUNTRY_CURRENCY: Record<string, string> = {
  GB: "GBP", IM: "GBP", JE: "GBP", GG: "GBP",
  US: "USD", CA: "CAD", AU: "AUD", NZ: "NZD", CH: "CHF", SE: "SEK", NO: "NOK",
  DK: "DKK", PL: "PLN", NG: "NGN", GH: "GHS", KE: "KES", ZA: "ZAR", AE: "AED",
  SA: "SAR", IN: "INR", PK: "PKR", SG: "SGD", HK: "HKD", JP: "JPY", KR: "KRW",
  CN: "CNY", BR: "BRL", MX: "MXN", TR: "TRY",
  ...Object.fromEntries(EURO_COUNTRIES.map((code) => [code, "EUR"])),
};

export function defaultCurrencyForCountry(countryCode: string | null | undefined): string {
  if (!countryCode) return "";
  return COUNTRY_CURRENCY[countryCode.toUpperCase()] ?? "";
}

// "GBP" -> "GBP (£)", falling back to the bare code where the browser has
// no narrow symbol for it.
export function currencyLabel(code: string): string {
  try {
    const symbol = new Intl.NumberFormat("en-GB", { style: "currency", currency: code, currencyDisplay: "narrowSymbol" })
      .formatToParts(0)
      .find((part) => part.type === "currency")?.value;
    return symbol && symbol !== code ? `${code} (${symbol})` : code;
  } catch {
    return code;
  }
}
