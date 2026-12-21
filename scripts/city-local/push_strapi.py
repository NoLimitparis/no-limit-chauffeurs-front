"""Remplit les champs « contexte local » des 22 villes dans Strapi, pour chaque langue.

Usage : STRAPI_TOKEN=xxx python3 scripts/city-local/push_strapi.py [--dry-run] [en fr it ...]
Sans langue en argument, toutes les langues de content/ sont envoyées.

Le jeton n'est lu que dans la variable d'environnement : ne jamais l'écrire dans un fichier.
Prérequis : le modèle City de Strapi contient les champs de la PR backend « champs-ville-seo »,
et la fiche de la ville existe déjà dans la langue (sinon la ville est sautée et signalée).
Seuls les 9 champs de contexte local sont envoyés : le reste de la fiche ne bouge pas.
"""
import json, os, sys, urllib.request, urllib.error

S = os.environ.get('STRAPI_URL', 'https://wise-treasure-6a6758646d.strapiapp.com')
T = os.environ.get('STRAPI_TOKEN')
DRY = '--dry-run' in sys.argv
HERE = os.path.dirname(os.path.abspath(__file__))
FIELDS = ['aeroport_principal', 'temps_aeroport', 'quartiers_cles', 'hotels_cles', 'saison_forte',
          'conseil_local', 'texte_ville', 'trajets_populaires', 'faq_ville']


def req(method, path, body=None):
    h = {'Content-Type': 'application/json'}
    if T:
        h['Authorization'] = 'Bearer ' + T
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(S + path, method=method, headers=h, data=data)
    try:
        with urllib.request.urlopen(r, timeout=60) as resp:
            return resp.status, json.loads(resp.read() or b'{}')
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read() or b'{}')


def cities(locale):
    st, res = req('GET', f'/api/cities?locale={locale}&pagination[pageSize]=100&fields[0]=slug')
    if st != 200:
        sys.exit(f'Lecture des villes {locale} impossible ({st})')
    return {c['slug']: c['documentId'] for c in res['data']}


if not T and not DRY:
    sys.exit('STRAPI_TOKEN manquant')

langs = [a for a in sys.argv[1:] if not a.startswith('--')] or sorted(
    f[:-5] for f in os.listdir(os.path.join(HERE, 'content')) if f.endswith('.json'))
en = cities('en')
for lang in langs:
    content = json.load(open(os.path.join(HERE, 'content', f'{lang}.json')))
    existing = cities(lang)
    for slug, fields in content.items():
        doc = en.get(slug)
        if not doc:
            print('?? ville inconnue dans Strapi :', slug)
            continue
        if doc not in existing.values():
            print(f'-- {lang} {slug} : pas de fiche dans cette langue, sautée')
            continue
        data = {k: fields[k] for k in FIELDS}
        if DRY:
            print('DRY', lang, slug, json.dumps(data, ensure_ascii=False)[:120])
            continue
        st, res = req('PUT', f'/api/cities/{doc}?locale={lang}', {'data': data})
        print(st, lang, slug, (res.get('error') or {}).get('message', 'ok'))
