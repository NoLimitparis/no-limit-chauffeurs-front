// Armored fleet shown on /services/armored-vehicles (from the "Armored – Price list" brochure).
// Rates are copied from the brochure EXCLUDING VAT (HT), in euros: daily rates for 12 hours of
// disposal, chauffeur included, 200 km per day included.
// rates: [1 to 3 days, 7 days, 30 days]; extraHour and extraKm in euros.
// The page shows prices INCLUDING VAT (TTC): use withVat() before displaying.
export const ARMORED_PERIODS = ["1 to 3 days", "7 days", "30 days"];

export const ARMORED_FILTERS = [
  { id: "all", label: "All vehicles" },
  { id: "b", label: "B6 / B7 / B6+" },
  { id: "vpam", label: "VPAM 4" },
  { id: "vr6", label: "VR6" },
  { id: "vr9", label: "VR9 / VR10" },
];

export const ARMORED_FLEET = [
  { name: "Dodge Nitro R/T", detail: "260 hp", level: "B6 / B7", filter: "b", image: "dodge-nitro", rates: [3289, 19800, 77000], extraHour: 198, extraKm: 1.65 },
  { name: "BMW 7 Series High Security", detail: "2016", level: "B6+", filter: "b", image: "bmw-7-series", rates: [4389, 21450, 65670], extraHour: 220, extraKm: 2.75 },
  { name: "BMW X5 Protection", detail: "2021", level: "VR6", filter: "vr6", image: "bmw-x5", rates: [6820, 43780, 174900], extraHour: 220, extraKm: 3.85 },
  { name: "DS 7 Vauban", detail: "2025", level: "VPAM 4", filter: "vpam", image: "ds7-vauban", rates: [4389, 28600, 99000], extraHour: 198, extraKm: 3.85 },
  { name: "Mercedes-Benz S 680 Guard", detail: "2022", level: "VR9", filter: "vr9", image: "s680-guard-2022", rates: [8789, 59400, 209000], extraHour: 242, extraKm: 5.5 },
  { name: "Mercedes-Benz S 680 Guard", detail: "2025", level: "VR10", filter: "vr9", image: "s680-guard-2025", rates: [9889, 64900, 209000], extraHour: 242, extraKm: 5.5 },
];

export const VAT_RATE = 0.2;

// HT -> TTC. Daily and hourly rates rounded to the euro, per-km rates to the cent.
export const withVat = (ht, decimals = 0) => {
  const factor = 10 ** decimals;
  return Math.round(ht * (1 + VAT_RATE) * factor) / factor;
};

// "3 947 €", "1,65 €" — French number format, as in the brochure.
export const formatEuro = (value) =>
  `${value.toLocaleString("fr-FR", { minimumFractionDigits: Number.isInteger(value) ? 0 : 2 }).replace(/ | /g, " ")} €`;
