# Local fonts

The frontend self-hosts Montserrat, Noto Serif Display, Roboto and Tinos using `next/font/local`. This avoids fetching Google Fonts CSS and binaries during `next build`. Existing per-component class names, requested weight ranges, normal/italic styles and preload settings are retained. The non-preloaded variants are shared in `index.js`; the smaller preloaded modules keep route-specific preloads separate.

The WOFF2 assets were generated (lossless format conversion) from the SIL Open Font License fonts in the [Google Fonts repository](https://github.com/google/fonts). The Noto Serif Display and Roboto width axes are fixed at their normal width (100), matching the previous Google Fonts requests; the weight axes and character maps remain intact. Tinos is the bold italic static font. The original licenses are included in `licenses/`.

Source blobs:
- Montserrat: c97aca18592834d8706549c279cb8d5ac5d85f69
- Noto Serif Display normal: aaf1b30b37be2a157879524a5b352a24a21ca0df
- Noto Serif Display italic: 39f77c9274d2fbfc9ce9b3ea9aec537502c7e184
- Roboto: 5522a368d9072fd88c299916e61fcff369949061
- Tinos Bold Italic: a9abd086816f68d6eb3672f1d0babd1db1807d4a

Arabic pages use `IBMPlexSansArabic-*.woff2` and `NotoNaskhArabic.woff2` (SIL Open Font License), declared in `src/app/styles/arabic.css` with a `unicode-range`, so that only pages showing Arabic text download them.
