"""Shared by the four PDF generators (CGV, tours rates, rate card, transfer sheets) for Arabic.

The generators use logical CSS properties, so <html dir="rtl"> is enough for the layout. This file adds
the fonts of the site (src/app/fonts) and what Arabic writing needs: letters stay joined (no letter
spacing) and are never slanted.
"""
import base64
import re

RANGE = "U+0600-06FF, U+0750-077F, U+200C-200E, U+FB50-FDFF, U+FE70-FEFC"


def css(repo, sans="Montserrat", serif=None):
    """Styles to add after the generator's own: sans and serif are its font families for Latin text."""
    face = lambda family, file, weight: (
        f"@font-face {{ font-family: {family}; font-weight: {weight}; unicode-range: {RANGE}; src: url(data:font/woff2;base64,"
        f"{base64.b64encode((repo / 'src/app/fonts' / file).read_bytes()).decode()}) format('woff2'); }}\n")
    return (face("ArSans", "IBMPlexSansArabic-Regular.woff2", "100 500")
            + face("ArSans", "IBMPlexSansArabic-SemiBold.woff2", "501 900")
            + face("ArSerif", "NotoNaskhArabic.woff2", "400 700")
            + f"* {{ letter-spacing: 0 !important; font-style: normal !important; }}\nbody {{ font-family: ArSans, {sans}, sans-serif; }}\n"
            + (f"h1, h2, h2 .num {{ font-family: ArSerif, {serif}, serif; }}\n" if serif else ""))


def price(text):
    """Invisible isolation marks keep "€1,450" in this order inside an Arabic sentence."""
    return re.sub(r"(?<!\u2066)€\d[\d,.]*(?<=\d)", "\u2066\\g<0>\u2069", text)


def hours(text, h):
    """Arabic plural of "{h} ساعات": "ساعتان", "4 ساعات", "12 ساعة"."""
    if h == 2:
        return text.replace("2 ساعات", "ساعتان")
    return text.replace("ساعات", "ساعة") if h > 10 else text
