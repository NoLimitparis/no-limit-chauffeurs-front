"""Render a CGV JSON (src/app/lib/legal/cgv-v3-<lang>.json) to a PDF in the style of the official V3 PDFs.
Usage: python3 build_pdf.py <repo> <lang> <out.pdf> "<footer text>" "<header subtitle>"
Chinese (zh), Korean (ko) and Japanese (ja) also need the Noto Sans and Noto Serif fonts of Fontsource
(SC for zh, KR for ko, JP for ja), unpacked in $CJK_FONTS_DIR (default ~/.cache/cjkfonts): see docs/TRADUCTIONS.md,
sections Chinois, Coréen and Japonais.
"""
import os
import base64, html, json, re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

repo, lang, out, footer, subtitle = sys.argv[1:6]
repo = Path(repo)
sys.path.insert(0, str(repo / "scripts/i18n-ar"))
import pdf_arabic
data = json.loads((repo / f"src/app/lib/legal/cgv-v3-{lang}.json").read_text())
fonts = repo / "src/app/fonts"
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
logo = b64(repo / "public/logo-conciergerie.svg")

# Per-language bits: the bold lead-in of article 2 and the opening sentence of article 1.
ABROAD = {"fr": "Prestations en France et à l'étranger", "en": "Services in France and abroad", "it": "Servizi in Francia e all’estero", "es": "Servicios en Francia y en el extranjero", "pt": "Serviços na França e no exterior", "de": "Leistungen in Frankreich und im Ausland", "nl": "Diensten in Frankrijk en in het buitenland", "ru": "Услуги во Франции и за рубежом", "zh": "法国境内及境外服务", "ko": "프랑스 및 해외 서비스", "ja": "フランス国内および国外でのサービス", "tr": "Fransa’da ve yurt dışında hizmetler", "ar": "الخدمات في فرنسا وخارجها"}
OPENING = {"fr": "Les prestations sont fournies par", "en": "The services are provided by", "it": "I servizi sono forniti da", "es": "Los servicios son prestados por", "pt": "Os serviços são prestados pela", "de": "Die Leistungen werden von der", "nl": "De diensten worden geleverd door", "ru": "Услуги оказывает", "zh": "本服务由", "ko": "서비스는 상호", "ja": "本サービスは、", "tr": "Hizmetler,", "ar": "تُقدَّم الخدمات من قبل"}
# Chinese and Japanese end the bold lead-in with "。" and put no space after it.
LEAD = (re.compile(r"^(\d+\.\d+\.\s[^.。]+。|" + re.escape(ABROAD[lang]) + r"。)") if lang in ("zh", "ja")
        else re.compile(r"^(\d+\.\d+\.\s[^.]+\.|" + re.escape(ABROAD[lang]) + r"\.)(\s|$)"))

# Chinese, Korean and Japanese characters: Noto Sans (text) and Noto Serif (titles), loaded from Fontsource's CSS files.
# One row per language: Fontsource suffix, font-family suffix, html lang.
CJK_FONTS = {"zh": ("sc", "SC", "zh-Hans"), "ko": ("kr", "KR", "ko"), "ja": ("jp", "JP", "ja")}
CJK_DIR = Path(os.environ.get("CJK_FONTS_DIR", Path.home() / ".cache/cjkfonts"))
CJK = lang in CJK_FONTS
if CJK:
    sfx, fam, html_lang = CJK_FONTS[lang]
cjk_links = "".join(
    f'<link rel="stylesheet" href="{(CJK_DIR / pkg / "package" / css).as_uri()}">'
    for pkg, css in [(f"fontsource-noto-sans-{sfx}", "400.css"), (f"fontsource-noto-sans-{sfx}", "700.css"), (f"fontsource-noto-serif-{sfx}", "700.css")]
) if CJK else ""
SANS = f"Montserrat, 'Noto Sans {fam}'" if CJK else "Montserrat"
SERIF = f"Noto, 'Noto Serif {fam}'" if CJK else "Noto"

def para(s):
    s = s.replace(" €", "\u00a0€").replace(" %", "\u00a0%")
    e = html.escape(s)
    if s.startswith(OPENING[lang]):
        e = e.replace("No Limit Paris SAS", "<strong>No Limit Paris SAS</strong>", 1).replace("«No Limit Chauffeur»", "<strong>«No Limit Chauffeur»</strong>").replace("“No Limit Chauffeur”", "<strong>“No Limit Chauffeur”</strong>").replace("« No Limit Chauffeur »", "<strong>« No Limit Chauffeur »</strong>").replace("„No Limit Chauffeur“", "<strong>„No Limit Chauffeur“</strong>").replace("‘No Limit Chauffeur’", "<strong>‘No Limit Chauffeur’</strong>").replace("「No Limit Chauffeur」", "<strong>「No Limit Chauffeur」</strong>")
    m = LEAD.match(s)
    if m:
        lead = html.escape(m.group(1))
        e = f"<strong>{lead}</strong>{html.escape(s[len(m.group(1)):])}"
    return f"<p>{e}</p>"

def block(b):
    if isinstance(b, str):
        return para(b)
    if "list" in b:
        return "<ul>" + "".join(f"<li>{html.escape(i)}</li>" for i in b["list"]) + "</ul>"
    head = "".join(f"<th>{html.escape(h)}</th>" for h in b["headers"])
    rows = "".join("<tr>" + "".join(f"<td>{html.escape(c)}</td>" for c in r) + "</tr>" for r in b["rows"])
    return f'<table class="c{len(b["headers"])}"><thead><tr>{head}</tr></thead><tbody>{rows}</tbody></table>'

body = "".join(
    f'<section><h2>{html.escape(s["title"])}</h2>' + "".join(block(b) for b in s["blocks"]) + "</section>"
    for s in data["sections"]
)

doc = f"""<!doctype html><html lang="{html_lang if CJK else lang}" dir="{"rtl" if lang == "ar" else "ltr"}"><head><meta charset="utf-8">{cjk_links}<style>
@font-face {{ font-family: Montserrat; src: url(data:font/woff2;base64,{b64(fonts/'Montserrat.woff2')}) format('woff2'); font-weight: 100 900; }}
@font-face {{ font-family: Noto; src: url(data:font/woff2;base64,{b64(fonts/'NotoSerifDisplay.woff2')}) format('woff2'); font-weight: 100 900; }}
@page {{ size: A4; margin: 18mm 18mm 20mm 18mm; }}
body {{ margin: 0; font-family: {SANS}; font-weight: 400; font-size: 9.6pt; line-height: 1.55; color: #1d1d1d; }}
header {{ background: #000; border-radius: 3px; display: flex; align-items: center; padding: 22px 30px; margin-bottom: 18px; }}
header img {{ width: 100px; margin-inline-start: 12px; }}
header .t {{ margin-inline-start: auto; }}
header h1 {{ font-family: {SERIF}; font-weight: 700; color: #fff; font-size: 20pt; margin: 0 0 4px; white-space: nowrap; line-height: 1.15; }}
header .v {{ color: #e0a93c; font-size: 9.5pt; }}
h2 {{ font-family: {SERIF}; font-weight: 700; font-size: 13pt; margin: 18px 0 8px; padding-bottom: 4px; border-bottom: 1px solid #c3c3c3; break-after: avoid; }}
p {{ margin: 0 0 8px; text-align: justify; }}
html[lang="ko"] p, html[lang="ko"] td, html[lang="ko"] li {{ word-break: keep-all; text-align: left; }}
html[lang="de"] p, html[lang="de"] td, html[lang="nl"] p, html[lang="nl"] td, html[lang="ru"] p, html[lang="ru"] td {{ hyphens: auto; }}
strong {{ font-weight: 700; }}
ul {{ margin: 0 0 8px; padding-inline-start: 18px; list-style: none; }}
li {{ position: relative; margin-bottom: 3px; }}
li::before {{ content: "•"; color: #e0a93c; position: absolute; inset-inline-start: -13px; }}
table {{ width: 100%; border-collapse: collapse; margin: 4px 0 10px; font-size: 8.8pt; break-inside: avoid; }}
th {{ background: #111; color: #e0a93c; font-weight: 500; text-align: start; padding: 6px 8px; }}
td {{ padding: 6px 8px; border-bottom: 1px solid #e3e3e3; vertical-align: top; }}
tbody tr:nth-child(odd) td {{ background: #faf7f0; }}
table.c2 td:first-child {{ width: 28%; }}
{pdf_arabic.css(repo, "Montserrat", "Noto") + "p { text-align: start; }" if lang == "ar" else ""}</style></head><body>
<header><img src="data:image/svg+xml;base64,{logo}"><div class="t"><h1>{html.escape(data["title"][0].upper() + data["title"][1:])}</h1><div class="v">{html.escape(subtitle)}</div></div></header>
{body}
</body></html>"""

Path(out).with_suffix(".html").write_text(doc)
foot = f"""<div dir="{"rtl" if lang == "ar" else "ltr"}" style="font-family: sans-serif; font-size: 6.5pt; color: #333; width: 100%; margin: 0 18mm; display: flex; justify-content: space-between;">
<span>{html.escape(footer)}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    pg = b.new_page()
    if CJK:  # the font CSS files are local: the page must be opened from a file to read them
        pg.goto(Path(out).with_suffix(".html").resolve().as_uri(), wait_until="networkidle")
        pg.evaluate("document.fonts.ready")
    else:
        pg.set_content(doc, wait_until="networkidle")
    pg.pdf(path=out, format="A4", print_background=True, display_header_footer=True,
           header_template="<span></span>", footer_template=foot,
           margin={"top": "18mm", "bottom": "20mm", "left": "18mm", "right": "18mm"})
    b.close()
print("ok", out)
