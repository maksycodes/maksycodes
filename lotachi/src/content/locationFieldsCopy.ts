// Generic UI chrome for the shared location components (LocationFields.tsx)
// — placeholders, validation messages and button labels that read the same
// wherever a country/city combobox appears, regardless of which form it's
// in. Each form's own content file still owns the field's heading/intro
// text, since what the rows actually represent differs by form (a
// provider's training sites vs. a brand's event locations).
export const locationFieldsCopy = {
  countryPlaceholder: "Start typing a country",
  countryRequiredError: "Please select a country.",
  cityRequiredError: "Please tell us the town or city.",
  cityNotListedLabel: "This location isn't listed",
  cityManualPlaceholder: "Type the town or city",
  citySearchAgainLabel: "Search for it instead",
  addLocationLabel: "+ Add another location",
  removeLocationLabel: "Remove",
};
