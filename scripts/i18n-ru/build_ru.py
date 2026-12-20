"""Builds messages/ru.json from the Russian texts in scripts/i18n-ru/parts/*.json.

Russian declines city and country names ("Париж" → "в Париже", "из Парижа"), but Strapi gives the
nominative only ({cityName}, {city}, {country}). The parts write the needed form as a marker:
  ⟦v:cityName⟧  "в Париже", "на Сардинии"   (where: в/на + prepositional)
  ⟦a:cityName⟧  "в Париж", "на Сардинию"    (where to: в/на + accusative)
  ⟦a0:cityName⟧ "Париж", "Сардинию"         (accusative, no preposition)
  ⟦g:cityName⟧  "Парижа", "Сардинии"        (genitive: "атмосфера Парижа")
and this script turns each marker into an ICU select on the Strapi name. A name missing from the
tables (a new city) falls back to "в {cityName}" / "{cityName}", which reads right for names that do
not decline (Монако, Сен-Тропе, Бордо, Портофино). Add every new Strapi city here.
Usage: python3 scripts/i18n-ru/build_ru.py  (from the repository root)
"""
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))

# Strapi nom_ville (ru) → (prepositional with preposition, accusative with preposition, accusative, genitive)
CITIES = {
    "Париж": ("в Париже", "в Париж", "Париж", "Парижа"),
    "Канны": ("в Каннах", "в Канны", "Канны", "Канн"),
    "Монако": ("в Монако", "в Монако", "Монако", "Монако"),
    "Бордо": ("в Бордо", "в Бордо", "Бордо", "Бордо"),
    "Куршевель": ("в Куршевеле", "в Куршевель", "Куршевель", "Куршевеля"),
    "Межев": ("в Межеве", "в Межев", "Межев", "Межева"),
    "Мадрид": ("в Мадриде", "в Мадрид", "Мадрид", "Мадрида"),
    "Барселона": ("в Барселоне", "в Барселону", "Барселону", "Барселоны"),
    "Марбелья": ("в Марбелье", "в Марбелью", "Марбелью", "Марбельи"),
    "Ибица": ("на Ибице", "на Ибицу", "Ибицу", "Ибицы"),
    "Милан": ("в Милане", "в Милан", "Милан", "Милана"),
    "Рим": ("в Риме", "в Рим", "Рим", "Рима"),
    "Флоренция": ("во Флоренции", "во Флоренцию", "Флоренцию", "Флоренции"),
    "Комо": ("на озере Комо", "на озеро Комо", "озеро Комо", "озера Комо"),
    "Сардиния": ("на Сардинии", "на Сардинию", "Сардинию", "Сардинии"),
    "Маддалена": ("на Маддалене", "на Маддалену", "Маддалену", "Маддалены"),
    "Женева": ("в Женеве", "в Женеву", "Женеву", "Женевы"),
    "Цюрих": ("в Цюрихе", "в Цюрих", "Цюрих", "Цюриха"),
    "Гштаад": ("в Гштааде", "в Гштаад", "Гштаад", "Гштаада"),
    "Лондон": ("в Лондоне", "в Лондон", "Лондон", "Лондона"),
}
# Strapi nom_pays (ru)
COUNTRIES = {
    "Франция": ("во Франции", "во Францию", "Францию", "Франции"),
    "Испания": ("в Испании", "в Испанию", "Испанию", "Испании"),
    "Италия": ("в Италии", "в Италию", "Италию", "Италии"),
    "Швейцария": ("в Швейцарии", "в Швейцарию", "Швейцарию", "Швейцарии"),
    "Англия": ("в Англии", "в Англию", "Англию", "Англии"),
}
FORM = {"v": 0, "a": 1, "a0": 2, "g": 3}
DEFAULT = {"v": "в {x}", "a": "в {x}", "a0": "{x}", "g": "{x}"}

# ICU select keys cannot hold "-" or spaces: a Strapi city name with one (Сен-Тропе) must not decline,
# which is why La Maddalena is stored in Strapi as "Маддалена" (the archipelago's usual Russian name).


def select(form, var):
    table = COUNTRIES if var == "country" else CITIES
    i = FORM[form]
    opts = []
    for name, forms in table.items():
        if forms[i] == DEFAULT[form].format(x=name):
            continue  # same as the fallback
        opts.append(f"{name} {{{forms[i]}}}")
    return "{" + var + ", select, " + " ".join(opts) + " other {" + DEFAULT[form].format(x="{" + var + "}") + "}}"


MARK = re.compile(r"⟦(v|a0|a|g):(\w+)⟧")


def expand(s):
    return MARK.sub(lambda m: select(m.group(1), m.group(2)), s)


def walk(x):
    if isinstance(x, dict):
        return {k: walk(v) for k, v in x.items()}
    return expand(x) if isinstance(x, str) else x


def main():
    en = json.load(open(os.path.join(ROOT, "messages/en.json")))
    out = {}
    for ns in en:
        if ns == "Airports":
            import importlib.util
            spec = importlib.util.spec_from_file_location("airports_ru", os.path.join(HERE, "airports_ru.py"))
            mod = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(mod)
            out[ns] = {k: mod.page(k) for k in en[ns]}
            continue
        part = os.path.join(HERE, "parts", ns + ".json")
        out[ns] = walk(json.load(open(part)))
    with open(os.path.join(ROOT, "messages/ru.json"), "w") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
        f.write("\n")


if __name__ == "__main__":
    main()
