import localFont from "next/font/local";

// Self-hosted font definitions: no external font requests during production builds.

export const tinos700ItalicPreload = localFont({
  src: "./Tinos-BoldItalic.woff2",
  weight: "700",
  style: "italic",
  display: "swap",
  preload: true,
  adjustFontFallback: "Times New Roman",
});

export const montserrat300_400Preload = localFont({
  src: "./Montserrat.woff2",
  weight: "300 400",
  style: "normal",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});
