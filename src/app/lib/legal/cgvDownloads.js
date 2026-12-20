import cgv from "@/app/lib/legal/cgv-version.json";

// The two PDFs offered for download, in the order of the "download" and
// "download_original" labels of each locale's messages.
// - A locale with its own translation (cgv.translations, e.g. Italian): that
//   translation first, then the English one (always kept downloadable).
// - Otherwise (English, French): English first, then the French original.
export function cgvDownloads(locale) {
  const translation = cgv.translations?.[locale];
  if (translation) return [translation.filename, cgv.filename];
  return [cgv.filename, cgv.originalFilename];
}
