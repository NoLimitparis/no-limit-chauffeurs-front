# City and country translations

The message catalogs are templates. Do not select on a translated place name or
maintain a list of city-specific grammar in the frontend. The localized Strapi
city and country documents provide the place name, grammar, adjective, slogan,
event, atmosphere and landmark.

`src/app/lib/i18n/place-variables.js` is the single mapping from Strapi to the
message variables. City variables also include the populated country.

## Deployment order

1. Deploy the companion backend change adding localized grammar fields and
   filling them on existing draft/published rows.
2. Check the Strapi startup log for `Place grammar`, and verify the fields are
   present on published records, especially French Sardinia, German Switzerland
   and Russian Paris. Resolve any missing/renamed entries in Strapi first.
3. Deploy the frontend only after the backend fields are available.
4. Check city, country and all five city service pages in each affected locale.

The new fields are optional at the schema level for languages that do not use
them. When creating a new place, fill the relevant forms in Strapi for fr, it,
de, nl, pt, ru. If a form is absent, the frontend uses a value already present
on the Strapi document rather than a local lookup table; the wording may be
less natural until the field is populated.

| Strapi field | Message variable |
| --- | --- |
| ville_lieu_prefixe + ville_lieu_nom | cityLocation |
| ville_lieu_prefixe | cityLocationPrefix |
| ville_lieu_nom | cityLocationName |
| ville_destination | cityDestination |
| ville_objet | cityObject |
| ville_genitif | cityGenitive |
| ville_parcours | cityThrough |
| ville_parcours_total | cityThroughout |
| ville_origine | cityOrigin |
| pays_lieu | countryLocation |
| pays_genitif | countryGenitive |

`cityLocationCapitalized` capitalizes the localized place phrase for the start
of a sentence. Rich messages may put the strong tag around the name separately.

Run `node --test tests/place-variables.test.mjs` to validate the catalogs and the
mapping. Prices, booking data, and ICU plural rules are separate from geographic
content and must not be forced into the place schema.
