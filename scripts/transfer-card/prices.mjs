// Prints the Paris airport transfer prices and waiting rates of src/app/lib/pricing as JSON (same data as the site).
// Usage: node scripts/transfer-card/prices.mjs <repo>
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const repo = process.argv[2] || ".";
const dir = mkdtempSync(join(tmpdir(), "transfer-"));
for (const f of ["rates", "hourly", "transfer"]) {
  const src = readFileSync(join(repo, `src/app/lib/pricing/${f}.js`), "utf8");
  writeFileSync(join(dir, `${f}.mjs`), src.replace(/from "\.\/(\w+)"/g, 'from "./$1.mjs"'));
}
const { TRANSFER_AIRPORTS, transferQuote, transferVehicles, transferCard, transferConditions } = await import(join(dir, "transfer.mjs"));
const slug = "orly"; // same price for the three Paris airports
console.log(JSON.stringify({
  airports: Object.values(TRANSFER_AIRPORTS).map((a) => a.name),
  conditions: transferConditions("LANG"),
  vat: transferQuote(slug, "e-class").vat,
  vehicles: transferVehicles(slug).map((v) => ({ ...v, file: transferCard(v.id, "LANG") })),
}));
