import localFont from "next/font/local";

// Self-hosted font definitions: no external font requests during production builds.

export const notoSerifDisplay600ItalicPreload = localFont({
  src: "./NotoSerifDisplay-Italic.woff2",
  weight: "600",
  style: "italic",
  display: "swap",
  preload: true,
  adjustFontFallback: "Times New Roman",
});
