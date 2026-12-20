// Prints the city prices of src/app/lib/pricing/rates.js as JSON (the prices shown on the site).
// Usage: node scripts/rate-card/rates.mjs <repo>
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const repo = process.argv[2] || ".";
const dir = mkdtempSync(join(tmpdir(), "rates-"));
writeFileSync(join(dir, "rates.mjs"), readFileSync(join(repo, "src/app/lib/pricing/rates.js"), "utf8"));
const { COUNTRIES, VEHICLES, EXTRA_KILOMETRE_RATES } = await import(join(dir, "rates.mjs"));
console.log(JSON.stringify({ countries: COUNTRIES, vehicles: VEHICLES, extraKm: EXTRA_KILOMETRE_RATES }));
