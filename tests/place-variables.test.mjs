import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { cityVariables, countryVariables } from "../src/app/lib/i18n/place-variables.js";

const messagesDir = new URL("../messages/", import.meta.url);

test("no translation hardcodes geographic alternatives in ICU select rules", () => {
  for (const filename of readdirSync(messagesDir).filter(x => x.endsWith(".json"))) {
    const source = readFileSync(new URL(filename, messagesDir), "utf8");
    assert.doesNotThrow(() => JSON.parse(source));
    assert.doesNotMatch(source, /\{\s*(?:cityName|city|country|cityAdjective|countryAdjective)\s*,\s*select\s*,/);
  }
});

test("all geographic variables come from the localized city and its country", () => {
  const values = cityVariables({
    nom_ville: "Sardaigne", adjectif_ville: "de Sardaigne",
    slogan_ville: "une île", ambiance_ville: "méditerranéenne",
    evenement_local: "un festival", lieu_emblematique: "une plage",
    ville_lieu_prefixe: "en", ville_lieu_nom: "Sardaigne",
    ville_objet: "la Sardaigne",
    country: { nom_pays: "Italie", adjectif_pays: "d’Italie", pays_lieu: "en Italie" },
  });
  assert.equal(values.cityLocation, "en Sardaigne");
  assert.equal(values.cityLocationCapitalized, "En Sardaigne");
  assert.equal(values.cityObject, "la Sardaigne");
  assert.equal(values.countryLocation, "en Italie");
  assert.equal(values.cityAdjective, "de Sardaigne");
  assert.equal(values.citySlogan, "une île");
  assert.equal(values.iconicPlace, "une plage");
});

test("Russian inflections and an unknown new place use Strapi values, not a city table", () => {
  const values = cityVariables({
    nom_ville: "Париж", ville_lieu_prefixe: "в", ville_lieu_nom: "Париже",
    ville_destination: "в Париж", ville_genitif: "Парижа",
  });
  assert.equal(values.cityLocation, "в Париже");
  assert.equal(values.cityDestination, "в Париж");
  assert.equal(values.cityGenitive, "Парижа");
  assert.equal(cityVariables({ nom_ville: "New city" }).cityLocation, "New city");
  assert.equal(countryVariables({ nom_pays: "A country" }).countryLocation, "A country");
});
