"""Envoie dans Strapi (anglais) les titres et descriptions Google de la France et de ses 7 villes.

Usage : STRAPI_TOKEN=xxx python3 scripts/seo-en/push_strapi.py [--dry-run]

Le jeton n'est lu que dans la variable d'environnement : ne jamais l'écrire dans un fichier.
Seuls les champs de content.json sont envoyés (meta_title, meta_description, description_ville) :
le reste de la fiche ne bouge pas, et les autres pays non plus. /en-in/ lit les mêmes fiches.
Avec --dry-run : affiche l'ancien et le nouveau texte, sans rien envoyer.
"""
import json
import os
import sys
import urllib.error
import urllib.request

S = os.environ.get("STRAPI_URL", "https://wise-treasure-6a6758646d.strapiapp.com")
T = os.environ.get("STRAPI_TOKEN")
DRY = "--dry-run" in sys.argv
HERE = os.path.dirname(os.path.abspath(__file__))


def req(method, path, body=None):
    headers = {"Content-Type": "application/json"}
    if T:
        headers["Authorization"] = "Bearer " + T
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(S + path, method=method, headers=headers, data=data)
    try:
        with urllib.request.urlopen(r, timeout=60) as resp:
            return resp.status, json.loads(resp.read() or b"{}")
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read() or b"{}")


if not T and not DRY:
    sys.exit("STRAPI_TOKEN manquant")

content = json.load(open(os.path.join(HERE, "content.json"), encoding="utf-8"))
failed = False
for kind, entries in content.items():
    status, res = req("GET", f"/api/{kind}?locale=en&pagination[pageSize]=100")
    if status != 200:
        sys.exit(f"Lecture de {kind} impossible ({status})")
    current = {x["slug"]: x for x in res["data"]}
    for slug, fields in entries.items():
        entry = current[slug]
        if DRY:
            for field, new in fields.items():
                print(f"{slug} · {field}\n  avant : {entry.get(field)}\n  après : {new}")
            continue
        status, res = req("PUT", f"/api/{kind}/{entry['documentId']}?locale=en", {"data": fields})
        failed |= status != 200
        print(status, slug, (res.get("error") or {}).get("message", "ok"))
sys.exit(1 if failed else 0)
