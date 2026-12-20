// Prints the tour prices of src/app/lib/pricing/tours.js as JSON (same computation as the site).
// Usage: node scripts/tours-rates/prices.mjs <repo>
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const repo = process.argv[2] || ".";
const dir = mkdtempSync(join(tmpdir(), "tours-"));
const src = (f) => readFileSync(join(repo, "src/app/lib/pricing", f), "utf8");
writeFileSync(join(dir, "rates.mjs"), src("rates.js"));
writeFileSync(join(dir, "tours.mjs"), src("tours.js").replace('from "./rates"', 'from "./rates.mjs"'));
const { TOURS, tourPrices } = await import(join(dir, "tours.mjs"));
const { EXTRA_KILOMETRE_RATES } = await import(join(dir, "rates.mjs"));
const tours = Object.keys(TOURS).map((slug) => {
  const t = tourPrices(slug);
  return { slug, departure: t.departure, hours: t.hours, km: t.km, prices: t.prices.map((p) => p.price) };
});
console.log(JSON.stringify({ tours, extraKm: EXTRA_KILOMETRE_RATES }));
