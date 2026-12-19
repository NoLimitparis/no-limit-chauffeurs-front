import json, collections, sys, re
d = json.load(open(sys.argv[1] if len(sys.argv) > 1 else '/tmp/scan.json'))
TARGET = sys.argv[2] if len(sys.argv) > 2 else 'fr'   # language compared to EN
errors = [k for k, v in d.items() if isinstance(v, dict)]
issues = collections.defaultdict(list)   # signature -> pages
for k, fr in d.items():
    loc, vp, path = k.split('|', 2)
    if loc != TARGET or isinstance(fr, dict):
        continue
    en = d.get(f'en|{vp}|{path}')
    if not isinstance(en, list):
        continue
    enk = {x['k']: x for x in en}
    for x in fr:
        e = enk.get(x['k'])
        kind = None
        if x['occ'] >= 0.3 and (not e or e['occ'] < 0.3):
            kind = 'RECOUVERT'
        elif x['clip'] and not (e and e['clip']):
            kind = 'COUPÉ'
        elif x['spill'] and not (e and e['spill']):
            kind = 'DÉBORDE'
        elif e and not re.search(r'/p\d+/a\d+$',x['k']) and (x['btn'] or x['tag'] in ('h1', 'h2', 'h3', 'h4', 'small', 'span', 'label', 'button', 'a', 'dt')) and e['lines'] == 1 and x['lines'] >= 2 and x['w'] < 700:
            kind = 'PLUS DE LIGNES'
        if kind:
            issues[(kind, vp, x['k'].split('/')[-3:].__str__(), x['t'][:70])].append(path)
print('pages en erreur:', len(errors), errors[:5])
for (kind, vp, k, t), pages in sorted(issues.items(), key=lambda i: (-len(i[1]), i[0])):
    print(f'{len(pages):4d} | {kind:14} | {vp:7} | {t!r} | ex: {pages[0]}  [{k}]')
