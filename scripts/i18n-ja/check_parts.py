"""Compare a Japanese part file (or all) with messages/en.json:
same keys, same rich-text tags, and no variable that the English string lacks
(the page code only passes the variables the English text needs)."""
import json, re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
EN = json.load(open(ROOT / "messages/en.json"))
PARTS = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "scripts/i18n-ja/parts"
TAG = re.compile(r"<(/?)(\w+)>")
VAR = re.compile(r"\{([A-Za-z_]\w*)[,}]")
MARK = re.compile(r"⟦(?:v|a0|a|g):(\w+)⟧")
def tags(s): return sorted({m.group(2) for m in TAG.finditer(s) if not m.group(1)})
def vars_(s): return set(VAR.findall(s)) | set(MARK.findall(s))
def walk(en, ru, path, errs):
    if isinstance(en, dict):
        if not isinstance(ru, dict): errs.append(f"{path}: not an object"); return
        for k in en:
            if k not in ru: errs.append(f"{path}.{k}: missing")
            else: walk(en[k], ru[k], f"{path}.{k}", errs)
        for k in ru:
            if k not in en and not re.fullmatch(r"TourPricing\.dl_\w+|PricingPage\.download_\w+_local|VehiclePage\.dl_\w+_local|City\.HeroCity\.title_city", f"{path}.{k}"):
                errs.append(f"{path}.{k}: extra")
    else:
        if not isinstance(ru, str): errs.append(f"{path}: not a string"); return
        if tags(en) != tags(ru): errs.append(f"{path}: tags {tags(en)} != {tags(ru)}")
        extra = vars_(ru) - vars_(en) - ALLOWED.get(path, set())
        if extra: errs.append(f"{path}: variables not in English {sorted(extra)}")
# Variables the page code passes although the English text does not use them
# (checked in the components).
ALLOWED = {
    "Home.AboutUs.paragraph": {"years"},
    "Services.Airport-transfer.metadata.metadescription": {"airportFrom"},
    "VehiclePage.stat_passengers": {"count"},
    "VehiclePage.stat_suitcases": {"count"},
}
files = [PARTS] if PARTS.is_file() else sorted(PARTS.glob("*.json"))
total = 0
for f in files:
    ns = f.stem; errs = []
    walk(EN[ns], json.load(open(f)), ns, errs)
    total += len(errs)
    for e in errs: print(e)
print("problems:", total)
