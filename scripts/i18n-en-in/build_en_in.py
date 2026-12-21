"""Build messages/en-in.json (Indian English version, /en-in/) from messages/en.json.

1. Start from the English messages (same keys, same variables).
2. British spellings, as written in India (personalised, travelling, centre…).
3. Apply scripts/i18n-en-in/overrides.json: texts rewritten for Indian travellers,
   with a few Hindi words (Namaste, parivaar, shaadi…).

Checks: every override key exists in English, and keeps the English variables and tags
(no variable the code does not provide). Titles <= 60 characters, descriptions <= 165.

Run from the repository root: python3 scripts/i18n-en-in/build_en_in.py
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EN = json.loads((ROOT / "messages/en.json").read_text(encoding="utf-8"))
OVERRIDES = json.loads((Path(__file__).parent / "overrides.json").read_text(encoding="utf-8"))

# American → British spellings (Indian English). Applied to texts only, never to keys,
# variables ({…}) or tags (<…>).
SPELLINGS = [
    (r"\bpersonaliz", "personalis"),
    (r"\bPersonaliz", "Personalis"),
    (r"\bpersonnaliz", "personalis"),
    (r"\borganiz", "organis"),
    (r"\bOrganiz", "Organis"),
    (r"\bspecializ", "specialis"),
    (r"\bSpecializ", "Specialis"),
    (r"\brecogniz", "recognis"),
    (r"\btraveling", "travelling"),
    (r"\bTraveling", "Travelling"),
    (r"\btraveled", "travelled"),
    (r"\btraveler", "traveller"),
    (r"\bTraveler", "Traveller"),
    (r"\bcenter\b", "centre"),
    (r"\bCenter\b", "Centre"),
    (r"\bcolor", "colour"),
    (r"\bfavorite", "favourite"),
]
PROTECTED = re.compile(r"(\{[^{}]*\}|<[^<>]*>)")


def british(text):
    parts = PROTECTED.split(text)
    for i, part in enumerate(parts):
        if i % 2 == 0:
            for pattern, repl in SPELLINGS:
                part = re.sub(pattern, repl, part)
            parts[i] = part
    return "".join(parts)


def walk(node):
    if isinstance(node, dict):
        return {k: walk(v) for k, v in node.items()}
    if isinstance(node, list):
        return [walk(v) for v in node]
    if isinstance(node, str):
        return british(node)
    return node


def tokens(text):
    variables = set(re.findall(r"\{(\w+)", text))
    tags = set(re.findall(r"</?(\w+)", text))
    return variables, tags


def main():
    out = walk(EN)
    errors = []
    for path, value in OVERRIDES.items():
        if path.startswith("_"):
            continue
        keys = path.split(".")
        en_node, out_node = EN, out
        try:
            for k in keys[:-1]:
                en_node, out_node = en_node[k], out_node[k]
            english = en_node[keys[-1]]
        except (KeyError, TypeError):
            errors.append(f"unknown key: {path}")
            continue
        en_vars, en_tags = tokens(english)
        vars_, tags = tokens(value)
        if not vars_ <= en_vars:
            errors.append(f"{path}: variables {vars_ - en_vars} not in English")
        if not tags <= en_tags:
            errors.append(f"{path}: tags {tags - en_tags} not in English")
        leaf = keys[-1].lower()
        plain = re.sub(r"\{\w+\}", "Paris", value)
        if "title" in leaf and "meta" in path.lower() and len(plain) > 60:
            errors.append(f"{path}: title {len(plain)} characters (> 60)")
        if "description" in leaf and "meta" in path.lower() and len(plain) > 165:
            errors.append(f"{path}: description {len(plain)} characters (> 165)")
        if re.search(r"hindi", value, re.I):
            errors.append(f"{path}: never mention Hindi (no Hindi-speaking chauffeur)")
        out_node[keys[-1]] = value
    if errors:
        print("\n".join(errors))
        sys.exit(1)
    (ROOT / "messages/en-in.json").write_text(
        json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"messages/en-in.json written ({len(OVERRIDES) - 1} texts rewritten for India)")


if __name__ == "__main__":
    main()
