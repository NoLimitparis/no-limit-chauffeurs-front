"""Build the downloadable rate cards (full rate card, 4 pages, and Alps winter, 1 page) for one language.

Same look as the original EN/FR PDFs in public/pricing (made in a design tool), rebuilt in HTML and
printed with headless Google Chrome. City prices come from src/app/lib/pricing/rates.js (the prices
shown on the site, via rates.mjs); Alps prices from alps.json; city and route names from
messages/<lang>.json (PricingData); every other text from scripts/rate-card/strings-<lang>.json.

Usage: python3 scripts/rate-card/rate_card_pdf.py <repo> <lang>
Output: public/pricing/no-limit-chauffeur-rate-card-<lang>.pdf
        public/pricing/no-limit-chauffeur-rate-card-alps-winter-<lang>.pdf
"""
import os, base64, html, json, subprocess, sys, tempfile, unicodedata
from pathlib import Path

repo, lang = Path(sys.argv[1]).resolve(), sys.argv[2]
here = repo / "scripts/rate-card"
sys.path.insert(0, str(repo / "scripts/i18n-ar"))
import pdf_arabic
s = json.loads((here / f"strings-{lang}.json").read_text())
data = json.loads(subprocess.check_output(["node", str(here / "rates.mjs"), str(repo)]))
alps = json.loads((here / "alps.json").read_text())
pd = json.loads((repo / f"messages/{lang}.json").read_text()).get("PricingData", {})
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
FONTS = repo / "src/app/fonts"
esc = html.escape


def key(text):
    t = unicodedata.normalize("NFD", text)
    t = "".join(c for c in t if not unicodedata.combining(c)).lower()
    return "-".join("".join(c if c.isalnum() else " " for c in t).split())


def lookup(group, text):
    found = pd.get(group, {}).get(key(text))
    if found is None and lang != "en":
        sys.exit(f"messages/{lang}.json: PricingData.{group}.{key(text)} is missing")
    return found or text


name = lambda text: lookup("names", text)
route = lambda text: lookup("routes", text)


def group(n):
    # Same grouping as the tours rate cards: it/es none below 10 000, pt/de/nl "1.125", en/fr "1 125".
    if lang in ("it", "es") and n < 10000:
        return str(n)
    if lang in ("pt", "de", "nl", "tr"):  # tr: "1.125"
        return f"{n:,}".replace(",", ".")
    return f"{n:,}".replace(",", "\u202f")


def euro(n, suffix=""):
    if lang == "zh":  # Chinese: like the site, "€1,125", "€90/小时"
        return f"€{n:,}{suffix.replace('/h', '/小时')}"
    if lang == "ko":  # Korean: like the site, "€1,125", "€90/시간"
        return f"€{n:,}{suffix.replace('/h', '/시간')}"
    if lang == "ja":  # Japanese: like the site, "€1,125", "€90/時間"
        return f"€{n:,}{suffix.replace('/h', '/時間')}"
    if lang == "ar":  # Arabic: like the site, "€1,125", "€90/ساعة"
        return f"€{n:,}{suffix.replace('/h', '/ساعة')}"
    if lang == "nl":  # Dutch: "€ 1.125", "€ 90/u" (uur)
        return f"€\u00a0{group(n)}{suffix.replace('/h', '/u')}"
    if lang == "ru":  # Russian: "1 125 €", "90 €/ч" (час)
        return f"{group(n)}\u00a0€{suffix.replace('/h', '/ч')}"
    if lang == "tr":  # Turkish: "1.125 €", "90 €/saat"
        return f"{group(n)}\u00a0€{suffix.replace('/h', '/saat')}"
    if lang == "pt":  # pt-BR: "€ 1.125", "€ 90/h"
        return f"€\u00a0{group(n)}{suffix}"
    return f"{group(n)}\u00a0€{suffix}"


def cents(v):
    if lang in ("zh", "ko", "ja", "ar"):  # "€2.50"
        return f"€{v:.2f}"
    t = f"{v:.2f}".replace(".", ",")
    return f"€\u00a0{t}" if lang in ("pt", "nl") else f"{t}\u00a0€"


def hours(text, h):
    return pdf_arabic.hours(text, h) if lang == "ar" else text


def heading(n, text):
    return f'<h2><span class="num">{n}.</span> <em>{esc(text)}</em></h2>'


def cell(p):
    return "—" if p is None else f"{euro(p[0])} · {euro(p[1], '/h')}"


vehicles = [name(v["name"]) for v in data["vehicles"]]


def country_table(c):
    head = f'<th class="c">{esc(s["col_city"])}</th>' + "".join(f"<th>{esc(v)}</th>" for v in vehicles)
    rows = []
    for city in c["cities"]:
        k = key(city["name"])
        label = name(city["name"]) + s.get("city_suffix", {}).get(k, "")
        rows.append(
            f'<tr><td class="c"><b>{esc(label)}</b><span class="r">{esc(route(city["route"]))}</span>'
            f'<span class="g">{esc(s["distances"][k])}</span></td>'
            + "".join(f"<td>{cell(p)}</td>" for p in city["prices"]) + "</tr>")
    vat = lookup("vat", c["vat"])
    title = s["country_heading"].format(country=name(c["name"]), vat=vat)
    return title, f'<table class="grid"><thead><tr>{head}</tr></thead><tbody>{"".join(rows)}</tbody></table>'


def page(n, total, footer, body, first=False):
    bg = '<div class="bg"></div>' if first else ""
    return (f'<section class="page{" first" if first else ""}">{bg}<div class="content">{body}</div>'
            f'<footer><span>{esc(footer)}</span><span>{n}/{total}</span></footer></section>')


def cover(title, subtitle, intro):
    logo = b64(here / "logo.png")
    return (f'<div class="cover"><img class="logo" src="data:image/png;base64,{logo}" alt="">'
            f'<h1>{esc(title)}</h1><p class="sub">{esc(subtitle)}</p><p class="intro">{esc(intro)}</p></div>')


CSS = f"""
@font-face {{ font-family: M; src: url(data:font/woff2;base64,{b64(FONTS / "Montserrat.woff2")}) format("woff2"); font-weight: 100 900; }}
@font-face {{ font-family: N; src: url(data:font/woff2;base64,{b64(FONTS / "NotoSerifDisplay.woff2")}) format("woff2"); font-weight: 100 900; }}
@page {{ size: A4; margin: 0; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; background: #141414; color: #e6e6e6; font-family: M, sans-serif; font-weight: 300; font-size: 7.6pt; line-height: 1.5; }}
.page {{ width: 210mm; height: 297mm; position: relative; overflow: hidden; page-break-after: always; background: #141414; }}
.bg {{ position: absolute; left: 0; right: 0; bottom: 0; height: 173mm; background: url(data:image/jpeg;base64,{b64(here / "background.jpg")}) center bottom / 100% auto no-repeat; }}
.content {{ position: relative; padding: 14mm 15mm 0 15mm; }}
.first .content {{ padding-top: 20mm; }}
.cover {{ text-align: center; }}
.logo {{ display: block; width: 40mm; margin: 0 auto; }}
h1 {{ font-family: N; font-weight: 700; font-size: 27pt; color: #fff; display: inline-block; margin: 11mm 0 0; padding: 2.2mm 15mm 2.6mm;
      border: 0.3mm solid #e6e6e6; line-height: 1.15; min-width: 72mm; }}
.sub {{ color: #8c8c8c; font-size: 8pt; margin: 3mm 0 0; }}
.intro {{ font-size: 9pt; line-height: 1.45; margin: 7mm auto 0; max-width: 150mm; color: #e6e6e6; }}
h2 {{ font-weight: 700; font-size: 11.8pt; color: #fff; margin: 8mm 0 0; padding-bottom: 3.5mm; position: relative; }}
.first h2:first-of-type {{ margin-top: 9.5mm; }}
h2::after {{ content: ""; position: absolute; inset-inline-start: 0; bottom: 0; width: 26mm; border-bottom: 0.3mm solid #8c8c8c; }}
h2 .num {{ font-family: N; font-weight: 700; font-style: normal; }}
h2 em {{ font-style: italic; }}
.content > h2:first-child {{ margin-top: 0; }}
table {{ width: 100%; border-collapse: collapse; margin-top: 4.5mm; }}
th {{ color: #ffc151; font-weight: 600; text-align: start; padding: 0 1.5mm 2mm; border-bottom: 0.45mm solid #ffc151; white-space: nowrap; }}
td {{ vertical-align: top; padding: 1.6mm 1.5mm 1.4mm; border-bottom: 0.2mm solid #3d3d3d; white-space: nowrap; }}
.grid th.c, .grid td.c {{ width: 34%; white-space: normal; padding-inline-start: 2mm; }}
td.c b {{ display: block; color: #fff; font-weight: 600; }}
td.c .r {{ display: block; color: #b8b8b8; font-size: 6.8pt; }}
td.c .g {{ display: block; color: #ffc151; font-size: 6.8pt; }}
.small td, .small th {{ font-size: 7pt; }} .small td {{ padding: 1.5mm 1.5mm 1.3mm; }}
.season td:nth-child(1) {{ width: 34%; }} .season td:nth-child(2) {{ width: 24%; }}
.note {{ margin: 3mm 0 0; line-height: 1.6; }}
.para {{ margin: 3.5mm 0 0; line-height: 1.6; }}
.wrap td {{ white-space: normal; }}
ul {{ margin: 3.5mm 0 0; padding: 0; list-style: none; }}
li {{ position: relative; padding-inline-start: 4mm; margin-bottom: 1.2mm; line-height: 1.5; }}
li::before {{ content: ""; position: absolute; inset-inline-start: 0.6mm; top: 1.4mm; width: 1.3mm; height: 1.3mm; background: #ffc151; }}
li.gap {{ margin-top: 3mm; }}
.alps td .sub {{ color: #b8b8b8; font-size: 6.8pt; }}
.alps td, .alps th {{ font-size: 7pt; line-height: 1.3; }} .alps td {{ padding: 0.9mm 1.5mm 0.8mm; }} .alps th {{ padding-bottom: 1.3mm; }}
.alps td b {{ color: #fff; font-weight: 600; }}
.alps td.p {{ padding-inline-end: 1mm; }}
footer {{ position: absolute; left: 15mm; right: 15mm; bottom: 6mm; display: flex; justify-content: space-between; color: #3d3d3d; font-size: 5.2pt; }}
.alps-page .logo {{ width: 34mm; }} .alps-page h1 {{ margin-top: 7mm; }} .alps-page .intro {{ margin-top: 5mm; }} .alps-page h2 {{ margin-top: 4mm; padding-bottom: 2.5mm; }} .alps-page .first h2:first-of-type {{ margin-top: 5mm; }} .alps-page table {{ margin-top: 3mm; }} .alps-page .first .content {{ padding-top: 13mm; }} .alps-page li {{ margin-bottom: 0.6mm; font-size: 7pt; }} .alps-page .note {{ font-size: 7pt; }} .alps-page ul {{ margin-top: 3mm; }}
"""


# Chinese, Korean and Japanese: Noto Sans and Noto Serif (SC for zh, KR for ko, JP for ja) from Fontsource, unpacked in $CJK_FONTS_DIR
# (default ~/.cache/cjkfonts, see docs/TRADUCTIONS.md); no italics. One row per language: Fontsource suffix,
# font-family suffix, html lang.
CJK_FONTS = {"zh": ("sc", "SC", "zh-Hans"), "ko": ("kr", "KR", "ko"), "ja": ("jp", "JP", "ja")}
CJK_DIR = Path(os.environ.get("CJK_FONTS_DIR", Path.home() / ".cache/cjkfonts"))
if lang in CJK_FONTS:
    sfx, fam, _ = CJK_FONTS[lang]
    CJK = "".join(
        f'<link rel="stylesheet" href="{(CJK_DIR / pkg / "package" / css).as_uri()}">'
        for pkg, css in [(f"fontsource-noto-sans-{sfx}", "300.css"), (f"fontsource-noto-sans-{sfx}", "600.css"),
                         (f"fontsource-noto-sans-{sfx}", "700.css"), (f"fontsource-noto-serif-{sfx}", "700.css")]
    ) + (f"<style>body {{ font-family: M, 'Noto Sans {fam}', sans-serif;{' word-break: keep-all;' if lang != 'ja' else ''} }} "
         f"h1, h2 .num {{ font-family: N, 'Noto Serif {fam}'; }} h2 em {{ font-style: normal; }}</style>")
elif lang == "ar":
    CJK = f'<style>{pdf_arabic.css(repo, "M", "N")}</style>'
else:
    CJK = ""


def html_doc(pages, cls=""):
    html_lang = CJK_FONTS[lang][2] if lang in CJK_FONTS else lang
    return f'<!doctype html><html lang="{html_lang}" dir="{"rtl" if lang == "ar" else "ltr"}"><head><meta charset="utf-8"><style>{CSS}</style>{CJK}</head><body class="{cls}">{"".join(pages)}</body></html>'


# ---- Full rate card (4 pages: France / Switzerland + Spain / Italy + UK + hourly / seasons + inclusions)
countries = {c["id"]: c for c in data["countries"]}
sec = {cid: country_table(countries[cid]) for cid in countries}
part = lambda n, cid: heading(n, sec[cid][0]) + sec[cid][1]

hourly_rows = "".join(
    f'<tr><td>{esc(name(v["name"]))}</td><td>{esc(hours(s["hours"].format(h=v["minHours"]), v["minHours"]))}</td>'
    f'<td>{esc(s["km_included"])}</td><td>{esc(s["extra_km"].format(p=cents(data["extraKm"][i])))}</td></tr>'
    for i, v in enumerate(data["vehicles"]))
hourly = (heading(6, s["hourly_title"]) + '<table class="small"><thead><tr>'
          + "".join(f"<th>{esc(h)}</th>" for h in s["hourly_cols"]) + f"</tr></thead><tbody>{hourly_rows}</tbody></table>"
          + f'<p class="note">{esc(s["hourly_note"])}</p>')
season_rows = "".join(f"<tr>{''.join(f'<td>{esc(x)}</td>' for x in r)}</tr>" for r in s["season_rows"])
season = (heading(7, s["season_title"]) + f'<p class="para">{esc(s["season_intro"])}</p>'
          + '<table class="small wrap season"><thead><tr>' + "".join(f"<th>{esc(h)}</th>" for h in s["season_cols"])
          + f"</tr></thead><tbody>{season_rows}</tbody></table>")
include = heading(8, s["include_title"]) + "".join(f'<p class="para">{esc(p)}</p>' for p in s["include"])

full = [
    page(1, 4, s["footer"], cover(s["title"], s["subtitle"], s["intro"]) + part(1, "france"), first=True),
    page(2, 4, s["footer"], part(2, "switzerland") + part(3, "spain")),
    page(3, 4, s["footer"], part(4, "italy") + part(5, "united-kingdom") + f'<p class="note">{esc(s["london_note"])}</p>' + hourly),
    page(4, 4, s["footer"], season + include),
]

# ---- Alps winter (1 page)
a = s["alps"]
alps_vehicles = vehicles[1:4]


def alps_table(rows, n, title):
    head = "".join(f"<th>{esc(h)}</th>" for h in [a["col_route"], a["col_distance"], *alps_vehicles])
    body = []
    for k, prices in rows:
        label, dist = a["routes"][k]
        body.append(f"<tr><td><b>{esc(label)}</b></td><td>{esc(dist) if dist else '—'}</td>"
                    + "".join(f'<td class="p">{euro(p)}</td>' for p in prices) + "</tr>")
    hr = alps["hourly"]
    body.append(f'<tr><td><b>{esc(a["hourly"])}</b><span class="sub" style="display:block">{esc(a["hourly_sub"])}</span></td><td>—</td>'
                + "".join(f'<td class="p">{euro(p, "/h")}<br><span style="color:#b8b8b8;font-size:6.8pt">'
                          f'{esc(hours(a["min"].format(h=h), h))}</span></td>' for p, h in hr) + "</tr>")
    return heading(n, title) + f'<table class="alps"><thead><tr>{head}</tr></thead><tbody>{"".join(body)}</tbody></table>'


bullets = "".join(f'<li{" class=\"gap\"" if i == a.get("gap_before") else ""}>{esc(b)}</li>' for i, b in enumerate(a["include"]))
alps_page = [page(1, 1, a["footer"],
                  cover(a["title"], a["subtitle"], a["intro"])
                  + alps_table(alps["courchevel"], 1, a["courchevel_title"])
                  + alps_table(alps["megeve"], 2, a["megeve_title"])
                  + heading(3, a["include_title"]) + f"<ul>{bullets}</ul>"
                  + f'<p class="note" style="margin-top:1mm">{esc(a["terms"])}</p>', first=True)]


def render(pages, out, cls=""):
    with tempfile.TemporaryDirectory() as d:
        src = Path(d) / "card.html"
        doc = html_doc(pages, cls)
        src.write_text(pdf_arabic.price(doc) if lang == "ar" else doc)
        subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
                        f"--print-to-pdf={out}", src.as_uri()], check=True, capture_output=True)
    print(out)


outdir = Path(sys.argv[3]) if len(sys.argv) > 3 else repo / "public/pricing"
render(full, outdir / f"no-limit-chauffeur-rate-card-{lang}.pdf")
render(alps_page, outdir / f"no-limit-chauffeur-rate-card-alps-winter-{lang}.pdf", "alps-page")
