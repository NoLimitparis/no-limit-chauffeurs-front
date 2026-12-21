"""Build the Russian message catalog from generic templates.

Grammatical place forms are localized fields in Strapi and mapped by
src/app/lib/i18n/place-variables.js. Never add name tables or ICU geographic
selects here. Usage: python3 scripts/i18n-ru/build_ru.py
"""
import importlib.util
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))

def main():
    en = json.load(open(os.path.join(ROOT, "messages/en.json")))
    spec = importlib.util.spec_from_file_location("airports_ru", os.path.join(HERE, "airports_ru.py"))
    airports = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(airports)
    out = {}
    for ns in en:
        if ns == "Airports":
            out[ns] = {k: airports.page(k) for k in en[ns]}
        else:
            out[ns] = json.load(open(os.path.join(HERE, "parts", ns + ".json")))
    with open(os.path.join(ROOT, "messages/ru.json"), "w") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
        f.write("\n")

if __name__ == "__main__":
    main()
