// Geography belongs to the localized Strapi document, never to the message catalog.
// The grammatical fields are optional for languages that do not need them.
export function countryVariables(country) {
  if (!country) return {};
  return {
    country: country.nom_pays,
    countryAdjective: country.adjectif_pays,
    countryLocation: country.pays_lieu || country.nom_pays,
    countryGenitive: country.pays_genitif || country.adjectif_pays || country.nom_pays,
  };
}

export function cityVariables(city) {
  const name = city.nom_ville;
  const prefix = city.ville_lieu_prefixe || "";
  const locationName = city.ville_lieu_nom || name;
  const location = [prefix, locationName].filter(Boolean).join(" ");
  return {
    ...countryVariables(city.country),
    cityName: name,
    cityAdjective: city.adjectif_ville,
    citySlogan: city.slogan_ville,
    cityAmbiance: city.ambiance_ville,
    localEvent: city.evenement_local,
    iconicPlace: city.lieu_emblematique,
    cityLocation: location,
    cityLocationPrefix: prefix,
    cityLocationName: locationName,
    cityLocationCapitalized: location.charAt(0).toUpperCase() + location.slice(1),
    cityDestination: city.ville_destination || location,
    cityObject: city.ville_objet || name,
    cityGenitive: city.ville_genitif || city.adjectif_ville || name,
    cityThrough: city.ville_parcours || location,
    cityThroughout: city.ville_parcours_total || city.ville_parcours || location,
    cityOrigin: city.ville_origine || city.adjectif_ville || name,
  };
}
