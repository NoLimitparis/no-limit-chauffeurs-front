"""Crée les variantes portugaises (locale=pt, Brésil) des pays, villes et véhicules dans Strapi.
Usage : STRAPI_TOKEN=xxx python3 push_strapi.py [--dry-run]
Les champs non traduits (slug, prix, images, relations, ordre…) sont recopiés depuis l'anglais."""
import json,os,sys,urllib.request
S=os.environ.get('STRAPI_URL','https://wise-treasure-6a6758646d.strapiapp.com'); T=os.environ.get('STRAPI_TOKEN'); DRY='--dry-run' in sys.argv
pt=json.load(open(os.path.join(os.path.dirname(__file__),'pt_content.json')))
def req(method,path,body=None):
    h={'Content-Type':'application/json'}
    if T: h['Authorization']='Bearer '+T
    r=urllib.request.Request(S+path,method=method,headers=h,data=json.dumps(body).encode() if body is not None else None)
    try:
        with urllib.request.urlopen(r,timeout=60) as resp: return resp.status,json.loads(resp.read() or b'{}')
    except urllib.error.HTTPError as e: return e.code,json.loads(e.read() or b'{}')
def en(t):
    return {x['documentId']:x for x in req('GET',f'/api/{t}?locale=en&pagination[pageSize]=100&populate=*')[1]['data']}
def media(m): return m['id'] if m else None
def push(t,doc,data):
    if DRY: print('DRY',t,doc,json.dumps(data,ensure_ascii=False)[:160]); return
    st,res=req('PUT',f'/api/{t}/{doc}?locale=pt',{'data':data})
    print(st,t,doc,(res.get('error') or {}).get('message','ok'))
countries=en('countries'); cities=en('cities'); vehicles=en('vehicles')
for doc,f in pt['countries'].items():
    e=countries[doc]
    push('countries',doc,{**f,'slug':e['slug'],'image_hero':media(e.get('image_hero')),'image_carte':media(e.get('image_carte'))})
for doc,f in pt['cities'].items():
    e=cities[doc]
    push('cities',doc,{**f,'slug':e['slug'],'image_hero':media(e.get('image_hero')),'country':(e.get('country') or {}).get('documentId')})
for doc,f in pt['vehicles'].items():
    e=vehicles[doc]
    data={k:e[k] for k in ['marque_vehicule','nombre_places','nombre_bagages','prix_transfert_aeroport','prix_transfert_ville','prix_voiture_disposition','slug','ordre_affichage','grille_tarifaire']}
    data.update({k:v for k,v in f.items() if k not in ('ideal_pour','equipements')})
    data['ideal_pour']=[{'texte':x} for x in f['ideal_pour']]
    data['equipements']=[{'texte':x} for x in f['equipements']]
    data['caracteristiques']=[{k:v for k,v in c.items() if k!='id'} for c in e.get('caracteristiques') or []]
    data['image_vehicule']=media(e.get('image_vehicule'))
    data['galerie']=[g['id'] for g in e.get('galerie') or []]
    push('vehicles',doc,data)
