"""Build the one-page airport transfer sheet of each vehicle (price, what is included, waiting rates).

Downloaded from the transfer calculator of the Paris airport pages. Prices come from
src/app/lib/pricing (rates.js, via prices.mjs), texts from strings.json and messages/<lang>.json.
Fonts: Fontsource packages montserrat, noto-sans-sc, -kr and -jp unpacked in $CJK_FONTS_DIR
(default ~/.cache/cjkfonts, see docs/TRADUCTIONS.md). Rendered with headless Google Chrome.

Usage: python3 scripts/transfer-card/transfer_card_pdf.py <repo> [lang ...]   (default: every language)
Output: public/transfers/no-limit-chauffeur-airport-transfer-paris-<vehicle>-<lang>.pdf
        public/transfers/no-limit-chauffeur-airport-transfer-conditions-<lang>.pdf (conditions alone)
"""
import base64, html, json, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

repo = Path(sys.argv[1]).resolve()
here = repo / "scripts/transfer-card"
sys.path.insert(0, str(repo / "scripts/i18n-ar"))
import pdf_arabic
strings = json.loads((here / "strings.json").read_text())
data = json.loads(subprocess.check_output(["node", str(here / "prices.mjs"), str(repo)]))
logo = base64.b64encode((repo / "public/logo-conciergerie.svg").read_bytes()).decode()
FONTS = Path(os.environ.get("CJK_FONTS_DIR", Path.home() / ".cache/cjkfonts"))
CJK = {"zh": ("sc", "SC", "zh-Hans"), "ko": ("kr", "KR", "ko"), "ja": ("jp", "JP", "ja")}
HOURS = (0, 1, 2)  # hours charged for each line of the waiting table: up to 15 minutes over = free
esc = html.escape

def money(lang, v):
    """Same formats as euroFor / euroCentsFor on the site; cents only when there are some."""
    t = str(int(v)) if v == int(v) else f"{v:.2f}"
    if lang in ("fr", "it", "es", "de", "ru", "tr"):
        return f"{t.replace('.', ',')}\u00a0€"
    if lang in ("pt", "nl"):
        return f"€\u00a0{t.replace('.', ',')}"
    return f"€{t}"

def key(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")

def page(lang, v):
    """Sheet of one vehicle, or the conditions alone (every vehicle category) when v is None."""
    s, m = strings[lang], json.loads((repo / f"messages/{lang}.json").read_text())
    names, rules, hc = m["PricingData"]["names"], m["TransferRules"], m["HourlyCalculator"]
    per_hour = lambda r: hc["per_hour"].replace("{rate}", money(lang, r))
    vat_label = m["PricingData"].get("vat", {}).get(key(data["vat"]), data["vat"])
    vat = hc["vat"].replace("{rate}", vat_label)
    airports = " · ".join(names[key(a)] for a in data["airports"])
    included = "".join(f"<li>{esc(rules[k])}</li>" for k in ("early", "tracking", "whatsapp", "welcome", "parking", "waiting"))
    if v:
        name = names[v["id"]]
        details = m["PricingData"]["details"].get(key(v["details"]), v["details"])
        intro = (f'<p class="details">{esc(details)}</p><div class="price"><div><strong>{esc(s["price"])}</strong>'
                 f'{esc(airports)} ↔ {esc(names["paris"])}<div class="small">{esc(s["both_ways"].replace("{vat}", vat))}</div></div>'
                 f'<b>{money(lang, v["price"])}</b></div>')
        rate = f"<span>{esc(per_hour(v['waitingRate']))}</span>"
        rows = "".join(f"<tr><td>{esc(t)}</td><td>{esc(s['free']) if h == 0 else money(lang, v['waitingRate'] * h)}</td></tr>"
                       for h, t in zip(HOURS, s["times"]))
        table = (f'<thead><tr><th>{esc(s["columns"][0])}</th><th>{esc(s["columns"][1])}</th></tr></thead>'
                 f'<tbody>{rows}</tbody>')
    else:
        name, intro, rate = rules["title"], "", ""
        table = "".join(f'<tr><td>{esc(names[x["id"]])}</td><td>{esc(per_hour(x["waitingRate"]))}</td></tr>'
                        for x in data["vehicles"])
    packs = ["montserrat"] + ([f"noto-sans-{CJK[lang][0]}"] if lang in CJK else [])
    css = "".join(f'<link rel="stylesheet" href="{(FONTS / f"fontsource-{p}/package/{w}.css").as_uri()}">'
                  for p in packs for w in (300, 400, 600))
    family = "Montserrat" + (f", 'Noto Sans {CJK[lang][1]}'" if lang in CJK else "")
    return f"""<!doctype html><html lang="{CJK[lang][2] if lang in CJK else lang}" dir="{"rtl" if lang == "ar" else "ltr"}"><head><meta charset="utf-8">
<title>No Limit Chauffeur – {esc(s["title"])} – {esc(name)}</title>{css}<style>
@page {{ size: A4; margin: 0; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; font-family: {family}, sans-serif; color: #333; font-size: 11pt; line-height: 1.5;{" word-break: keep-all;" if lang == "ko" else ""} }}
.page {{ width: 210mm; height: 296.5mm; position: relative; overflow: hidden; }}
header {{ background: #000; height: 28mm; display: flex; align-items: center; justify-content: space-between; gap: 10mm; padding: 0 16mm; }}
header img {{ width: 40mm; }}
header div {{ color: #f0b43c; text-align: end; font-size: 12pt; line-height: 1.35; }}
main {{ padding: 5mm 16mm 0; }}
h1 {{ margin: 0; font-weight: 300; font-size: 28pt; line-height: 1.15; color: #111; }}
.details {{ color: #777; margin: 1mm 0 5mm; }}
.price {{ background: #faf3e3; border-inline-start: 1.2mm solid #f0b43c; padding: 4mm 8mm; display: flex; justify-content: space-between; align-items: center; gap: 8mm; }}
.price b {{ font-size: 28pt; font-weight: 600; color: #000; white-space: nowrap; }}
.price strong {{ color: #111; font-weight: 600; display: block; }}
.small {{ font-size: 9.5pt; color: #666; }}
h2 {{ font-weight: 600; color: #111; font-size: 13pt; margin: 4mm 0 1mm; padding-bottom: 1.5mm; border-bottom: 0.4mm solid #f0b43c; display: flex; justify-content: space-between; gap: 6mm; }}
h2 span {{ white-space: nowrap; }}
ul {{ margin: 0; padding: 0; list-style: none; }}
li {{ padding-block: 0.5mm 0.8mm; padding-inline-start: 7mm; position: relative; }}
li::before {{ content: ""; position: absolute; inset-inline-start: 0.5mm; top: 2.3mm; width: 2.4mm; height: 2.4mm; border-radius: 50%; background: #f0b43c; }}
table {{ width: 100%; border-collapse: collapse; margin-bottom: 2mm; }}
th {{ text-align: start; font-size: 9pt; font-weight: 600; color: #777; padding: 1mm 0 2mm; }}
td {{ padding: 1.1mm 0; border-top: 0.2mm solid #ddd; }}
th:last-child, td:last-child {{ text-align: end; }}
td:last-child {{ font-weight: 600; color: #000; }}
p {{ margin: 0 0 1mm; }}
.liability {{ margin-top: 3mm; padding: 3mm 6mm; border: 0.4mm solid #f0b43c; font-size: 9pt; line-height: 1.38; color: #111; }}
.liability strong {{ display: block; font-weight: 600; margin-bottom: 1mm; }}
.liability .next {{ margin-top: 1.5mm; }}
footer {{ position: absolute; left: 0; right: 0; bottom: 0; height: 13mm; background: #000; color: #ddd; display: flex; align-items: center; justify-content: space-between; padding: 0 16mm; font-size: 8.5pt; }}
footer b {{ color: #f0b43c; font-weight: 400; }}
{pdf_arabic.css(repo) if lang == "ar" else ""}</style></head><body><div class="page">
<header><img src="data:image/svg+xml;base64,{logo}" alt=""><div>{esc(s["title"])}</div></header>
<main><h1>{esc(name)}</h1>{intro}
<h2>{esc(rules["included"])}</h2><ul>{included}</ul>
<h2>{esc(rules["extra"])}{rate}</h2>
<table>{table}</table>
<p class="small">{esc(rules["full_hour"])} {esc(rules["each_hour"])} {esc(rules["extra_parking"])}</p><p class="small">{esc(rules["surcharge"])}</p>
<div class="liability"><strong>{esc(rules["liability_title"])}</strong>{esc(rules["liability"])}<strong class="next">{esc(rules["no_show_title"])}</strong>{esc(rules["no_show"])}</div></main>
<footer><span><b>No Limit Chauffeur</b> · {esc(s["footer"])}</span><span>nolimitchauffeur.com · contact@nls.cab</span></footer>
</div></body></html>"""

def build(job):
    lang, v = job
    out = repo / ("public" + (v["file"] if v else data["conditions"]).replace("LANG", lang))
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as d:
        f = Path(d) / "sheet.html"
        f.write_text(pdf_arabic.price(page(lang, v)) if lang == "ar" else page(lang, v))
        subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
                        f"--user-data-dir={d}/profile", f"--print-to-pdf={out}", f.as_uri()], check=True, capture_output=True)
    return out.name

jobs = [(lang, v) for lang in (sys.argv[2:] or strings) for v in data["vehicles"] + [None]]
with ThreadPoolExecutor(3) as pool:
    for name in pool.map(build, jobs):
        print(name)
