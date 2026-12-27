// Downloadable rate cards (public/pricing). EN and FR keep the original English + French PDFs;
// every other language offers the English PDF plus its own translation, built with
// scripts/rate-card/rate_card_pdf.py (see docs/TRADUCTIONS.md).
// Each entry: [PricingPage message key, VehiclePage message key, file].
const TRANSLATED = ["it", "es", "pt", "de", "nl", "ru", "zh", "ko", "ja", "tr", "ar"];

export function rateCardDownloads(locale) {
  if (!TRANSLATED.includes(locale)) {
    return [
      ["download_full", "dl_full_en", "/pricing/no-limit-chauffeur-rate-card-en.pdf"],
      ["download_full_fr", "dl_full_fr", "/pricing/no-limit-chauffeur-rate-card.pdf"],
      ["download_alps", "dl_alps_en", "/pricing/no-limit-chauffeur-rate-card-alps-winter-en.pdf"],
      ["download_alps_fr", "dl_alps_fr", "/pricing/no-limit-chauffeur-rate-card-alps-winter.pdf"],
    ];
  }
  return [
    ["download_full", "dl_full_en", "/pricing/no-limit-chauffeur-rate-card-en.pdf"],
    ["download_full_local", "dl_full_local", `/pricing/no-limit-chauffeur-rate-card-${locale}.pdf`],
    ["download_alps", "dl_alps_en", "/pricing/no-limit-chauffeur-rate-card-alps-winter-en.pdf"],
    ["download_alps_local", "dl_alps_local", `/pricing/no-limit-chauffeur-rate-card-alps-winter-${locale}.pdf`],
  ];
}
