import localFont from "next/font/local";

// Self-hosted font definitions: no external font requests during production builds.

export const notoSerifDisplay400_600NormalItalicPreload = localFont({
  src: [
    { path: "./NotoSerifDisplay.woff2", weight: "400 600", style: "normal" },
    { path: "./NotoSerifDisplay-Italic.woff2", weight: "400 600", style: "italic" },
  ],
  display: "swap",
  preload: true,
  adjustFontFallback: "Times New Roman",
});
