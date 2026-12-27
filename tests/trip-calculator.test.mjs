import assert from "node:assert/strict";
import { test, before } from "node:test";
import { register } from "node:module";
import { readFileSync } from "node:fs";

// The site imports "./rates" without extension (Next.js style); Node needs it written out.
register(
  "data:text/javascript," +
    encodeURIComponent(
      'export const resolve = (s, c, n) => n(/^\\.\\/[a-z]+$/.test(s) && c.parentURL?.includes("/lib/pricing/") ? `${s}.js` : s, c);',
    ),
);

let tripQuotes, TRIP_KILOMETRE_RATES, frequentPlaces, COUNTRIES;
before(async () => {
  ({ tripQuotes, TRIP_KILOMETRE_RATES } = await import("../src/app/lib/pricing/trip.js"));
  ({ frequentPlaces } = await import("../src/app/lib/pricing/places.js"));
  ({ COUNTRIES } = await import("../src/app/lib/pricing/rates.js"));
});

const paris = { lat: 48.8683, lon: 2.3286 };
const cdg = { lat: 49.004, lon: 2.5711 };
const reims = { lat: 49.2539, lon: 4.0342 };
const nice = { lat: 43.6652, lon: 7.215 };
const cannes = { lat: 43.5528, lon: 7.0174 };
const courchevel = { lat: 45.4153, lon: 6.6347 };
const grid = (name) => COUNTRIES[0].cities.find((c) => c.name === name).prices;

test("a short trip costs the grid's transfer price", () => {
  const quote = tripQuotes(paris, cdg, 27.4);
  assert.equal(quote.km, 28);
  assert.deepEqual(quote.vehicles.map((v) => v.price), grid("Paris").map((p) => p[0]));
  assert.ok(quote.vehicles.every((v) => v.isMinimum));
});

test("a long trip is charged by the kilometre", () => {
  const quote = tripQuotes(paris, reims, 144);
  quote.vehicles.forEach((v, i) =>
    assert.equal(v.price, Math.max(grid("Paris")[i][0], 144 * TRIP_KILOMETRE_RATES[i])));
  assert.equal(quote.vehicles[0].isMinimum, false);
});

test("Nice airport to Cannes uses the higher Riviera transfer price and shows the season", () => {
  const quote = tripQuotes(nice, cannes, 27);
  assert.deepEqual(quote.vehicles.map((v) => v.price), grid("Monaco").map((p) => p[0]));
  assert.ok(quote.seasons.length);
});

test("vehicles not offered in a city are left out", () => {
  const ids = tripQuotes(paris, courchevel, 640).vehicles.map((v) => v.id);
  assert.deepEqual(ids, ["v-class", "s-class", "range-rover"]);
});

test("no price without two places and a distance", () => {
  assert.equal(tripQuotes(null, cdg, 10), null);
  assert.equal(tripQuotes(paris, cdg, 0), null);
  assert.equal(tripQuotes(paris, cdg, undefined), null);
});

test("airports are found by code, name or word", () => {
  for (const q of ["CDG", "roissy", "charles de g"]) assert.match(frequentPlaces(q)[0].label, /CDG/);
  assert.equal(frequentPlaces("aéroport").length, 6);
  assert.equal(frequentPlaces("hotel ritz paris")[0].label, "Ritz Paris");
  assert.equal(frequentPlaces("four seasons")[0].label, "Four Seasons George V, Paris");
  assert.equal(frequentPlaces("12 rue de Rivoli").length, 0);
});

test("every language has every calculator text", () => {
  const read = (l) => JSON.parse(readFileSync(new URL(`../messages/${l}.json`, import.meta.url)));
  const keys = Object.keys(read("fr").TripCalculator);
  for (const l of ["en", "en-in", "it", "es", "pt", "de", "nl", "ru", "zh", "ko", "ja", "tr", "ar"]) {
    const m = read(l);
    assert.deepEqual(Object.keys(m.TripCalculator), keys, l);
    assert.ok(m.ContactPage.prefill_trip && m.ContactPage.prefill_trip_message, l);
  }
});
