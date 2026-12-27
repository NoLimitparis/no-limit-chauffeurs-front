"""Build the downloadable private-tours rate card (one A4 page) for one language.

Prices come from src/app/lib/pricing/tours.js (same computation as the site, via prices.mjs);
texts from scripts/tours-rates/strings-<lang>.json; departure cities from messages/<lang>.json
(PricingData.departure). Rendered with headless Google Chrome, in the style of the EN/FR PDFs.

Usage: python3 scripts/tours-rates/tours_rates_pdf.py <repo> <lang>
Output: public/tours/rates/no-limit-chauffeur-private-tours-rates-<lang>.pdf
"""
import base64, html, json, os, re, subprocess, sys, tempfile
from pathlib import Path

repo, lang = Path(sys.argv[1]).resolve(), sys.argv[2]
here = repo / "scripts/tours-rates"
sys.path.insert(0, str(repo / "scripts/i18n-ar"))
import pdf_arabic
s = json.loads((here / f"strings-{lang}.json").read_text())
data = json.loads(subprocess.check_output(["node", str(here / "prices.mjs"), str(repo)]))
msgs = json.loads((repo / f"messages/{lang}.json").read_text())
departures = msgs.get("PricingData", {}).get("departure", {})
logo = base64.b64encode((repo / "public/logo-conciergerie.svg").read_bytes()).decode()
DDAY = {"normandy-dday-tours", "normandy-tours-from-paris", "private-normandy-tours", "omaha-beach",
        "american-cemetery-normandy", "utah-beach", "gold-beach"}

def group(n):
    # Same as the site: en-GB groups thousands ("1 450" in the PDFs), it-IT and es-ES do not below 10 000.
    if lang in ("it", "es") and n < 10000:
        return str(n)
    if lang in ("pt", "de", "nl", "tr"):  # pt-BR, de-DE, nl-NL and tr-TR: "1.450"
        return f"{n:,}".replace(",", ".")
    if lang == "ar":  # like the site: "€1,450"
        return f"{n:,}"
    return f"{n:,}".replace(",", "\u202f")

def euro(n):
    if lang in ("pt", "nl"):  # pt-BR and nl-NL write the sign first: "€ 1.450"
        return f"€\u00a0{group(n)}"
    return f"{group(n)}\u00a0€" if s["euro_after"] else f"€{group(n)}"

def cents(v):
    t = f"{v:.2f}"
    if lang in ("pt", "nl"):  # "€ 2,50"
        return f"€\u00a0{t.replace('.', ',')}"
    return f"{t.replace('.', ',')}\u00a0€" if s["euro_after"] else f"€{t}"

def hours(h):
    t = s["hours"].format(h=h)
    return pdf_arabic.hours(t, h) if lang == "ar" else t

def key(text):
    t = re.sub(r"[éè]", "e", text.lower()).replace("á", "a")
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")

esc = html.escape
def rows(section):
    out = []
    for t in data["tours"]:
        if (t["slug"] in DDAY) != (section == "dday"):
            continue
        name, sub = s["tours"][t["slug"]]
        dep = departures.get(key(t["departure"]), t["departure"])
        prices = "".join(f'<td class="p{" e" if i == 0 else ""}">{euro(p)}</td>' for i, p in enumerate(t["prices"]))
        out.append(f'<tr><td class="n"><b>{esc(name)}</b><span>{esc(sub)}</span></td><td class="d">{esc(dep)}</td>'
                   f'<td class="h">{hours(t["hours"])}<span>{t["km"]}&nbsp;{"كم" if lang == "ar" else "km"}</span></td>{prices}</tr>')
    return "".join(out)

def table(section):
    head = "".join(f'<th class="{c}">{esc(h)}</th>' for c, h in zip(["n", "d", "h", "p e", "p", "p", "p", "p"], s["columns"]))
    return f'<h2>{esc(s["sections"][section])}</h2><table><thead><tr>{head}</tr></thead><tbody>{rows(section)}</tbody></table>'

km = {"km_min": cents(data["extraKm"][0]), "km_max": cents(data["extraKm"][-1])}
# Chinese, Korean and Japanese: Noto Sans SC / KR / JP from Fontsource, unpacked in $CJK_FONTS_DIR (default ~/.cache/cjkfonts,
# see docs/TRADUCTIONS.md); no wide letter spacing. One row per language: Fontsource suffix, font-family suffix, html lang.
CJK_FONTS = {"zh": ("sc", "SC", "zh-Hans"), "ko": ("kr", "KR", "ko"), "ja": ("jp", "JP", "ja")}
html_lang = CJK_FONTS[lang][2] if lang in CJK_FONTS else lang
if lang in CJK_FONTS:
    sfx, fam, _ = CJK_FONTS[lang]
    CJK_DIR = Path(os.environ.get("CJK_FONTS_DIR", Path.home() / ".cache/cjkfonts")) / f"fontsource-noto-sans-{sfx}/package"
    cjk = ("".join(f'<link rel="stylesheet" href="{(CJK_DIR / w).as_uri()}">' for w in ("200.css", "400.css", "700.css"))
           + f"<style>body {{ font-family: 'DejaVu Sans', 'Noto Sans {fam}', sans-serif;{' word-break: keep-all;' if lang != 'ja' else ''} }} h1, .s, h2, th {{ letter-spacing: 0.04em !important; }}</style>")
elif lang == "ar":
    cjk = f'<style>{pdf_arabic.css(repo, "DejaVu Sans")}</style>'
else:
    cjk = ""
notes = lambda items: "".join(f"<p><b>{esc(b)}</b> {esc(t.format(**km))}</p>" for b, t in items)

doc = f"""<!doctype html><html lang="{html_lang}" dir="{"rtl" if lang == "ar" else "ltr"}"><head><meta charset="utf-8"><style>
@page {{ size: A4; margin: 0; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; font-family: "DejaVu Sans", sans-serif; color: #333; font-size: 7.3pt; line-height: 1.33; }}
.page {{ width: 210mm; height: 297mm; position: relative; }}
header {{ background: #000; height: 25.5mm; display: flex; align-items: center; padding: 0 10.5mm; }}
header img {{ width: 30mm; }}
header .t {{ margin-inline-start: auto; text-align: end; }}
header h1 {{ margin: 0; color: #fff; font-weight: 200; font-size: 21pt; letter-spacing: 0.16em; text-transform: uppercase; line-height: 1.1; }}
header .s {{ color: #f0b43c; font-size: 8.7pt; letter-spacing: 0.09em; text-transform: uppercase; margin-top: 2.2mm; }}
main {{ padding: 4.6mm 10.5mm 0; }}
.intro {{ font-size: 8.3pt; line-height: 1.5; margin: 0 0 3.2mm; }}
.intro strong {{ color: #333; }}
h2 {{ font-weight: 400; color: #111; font-size: 11.5pt; letter-spacing: 0.1em; text-transform: uppercase; margin: 0 0 0; padding-bottom: 1.2mm; border-bottom: 0.35mm solid #f0b43c; }}
table {{ width: 100%; border-collapse: collapse; margin-bottom: 3.3mm; }}
th {{ font-size: 6.4pt; letter-spacing: 0.08em; color: #777; text-transform: uppercase; font-weight: 700; padding: 1.6mm 1.4mm 0.8mm; text-align: end; white-space: nowrap; }}
th.n, th.d {{ text-align: start; }}
td {{ vertical-align: top; padding: 0.55mm 1.4mm 0.55mm; line-height: 1.28; border-bottom: 0.2mm solid #ddd; font-size: 8.2pt; color: #222; }}
td.n b {{ display: block; font-size: 8.2pt; color: #111; }}
td.n span, td.h span {{ display: block; color: #888; font-size: 7pt; }}
td.n {{ width: 30%; }} td.d {{ width: 9.5%; }}
td.h {{ text-align: end; white-space: nowrap; }}
td.p {{ text-align: end; white-space: nowrap; }}
.e {{ background: #faf3e3; }}
td.e {{ font-weight: 700; color: #000; }}
.notes {{ display: flex; gap: 7mm; font-size: 7.4pt; line-height: 1.45; color: #444; }}
.notes > div {{ flex: 1; }}
.notes p {{ margin: 0 0 1.2mm; }}
.notes b {{ color: #000; }}
footer {{ position: absolute; left: 0; right: 0; bottom: 0; height: 8.5mm; background: #000; color: #ddd; display: flex; align-items: center; justify-content: space-between; padding: 0 10.5mm; font-size: 8.2pt; }}
footer .g {{ color: #f0b43c; }}
</style>{cjk}</head><body><div class="page">
<header><img src="data:image/svg+xml;base64,{logo}" alt=""><div class="t"><h1>{esc(s["title"])}</h1><div class="s">{esc(s["subtitle"])}</div></div></header>
<main><p class="intro">{s["intro"]}</p>{table("dday")}{table("wine")}
<div class="notes"><div>{notes(s["notes_left"])}</div><div>{notes(s["notes_right"])}</div></div></main>
<footer><span><span class="g">No Limit Chauffeur</span> · {esc(s["footer_left"])}</span><span>{esc(s["footer_right"])}</span></footer>
</div></body></html>"""

out = repo / f"public/tours/rates/no-limit-chauffeur-private-tours-rates-{lang}.pdf"
with tempfile.TemporaryDirectory() as d:
    page = Path(d) / "rates.html"
    page.write_text(pdf_arabic.price(doc) if lang == "ar" else doc)
    subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
                    f"--print-to-pdf={out}", page.as_uri()], check=True, capture_output=True)
print(out)
