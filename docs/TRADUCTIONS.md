# Traductions du site No Limit Chauffeur

Guide pour ajouter ou maintenir une langue (français fait le 19/12/2026, italien et espagnol à venir).

## Où sont les textes

| Contenu | Emplacement |
|---|---|
| Textes fixes du site (titres, paragraphes, boutons, SEO) | `messages/<langue>.json` (next-intl), mêmes clés que `messages/en.json` |
| Langues actives | `src/i18n/routing.ts` (`locales`) et `src/app/sitemap.js` (`LOCALES`) |
| Pays, villes, véhicules | Strapi : une variante par langue (locale) de chaque fiche |
| Libellés de la page tarifs et des circuits (villes, aéroports, saisons…) | `messages/<langue>.json`, namespace `PricingData` (clé = texte anglais en slug, voir `src/app/lib/i18n/label.js`) |
| CGV | `src/app/lib/legal/cgv-v3-<langue>.json` (texte juridique repris mot pour mot du PDF officiel, jamais retraduit) |

Règle : aucun texte visible écrit en dur dans un composant. Tout passe par `useTranslations` / `getTranslations`.

## Variables venant de Strapi

Les phrases sont écrites pour que la valeur Strapi s'insère sans toucher au code :

| Variable | Champ Strapi | Comment l'écrire dans la langue cible |
|---|---|---|
| `{cityName}` / `{city}` | `nom_ville` | Nom seul (« Barcelone », « Sardaigne », « Côme »). En français, « à {cityName} » devient automatiquement « en Sardaigne » grâce à un `select` ICU dans `fr.json`. Clé de `select` = un seul mot. |
| `{country}` | `nom_pays` | Nom seul. En français toujours « en {country} » (les 5 pays sont féminins). |
| `{cityAdjective}` | `adjectif_ville` | En français : complément « de Paris », « d’Ibiza », « du lac de Côme » (pas d’adjectif à accorder). |
| `{countryAdjective}` | `adjectif_pays` | En français : « de France », « d’Italie ». |
| `{citySlogan}` | `slogan_ville` | Avec article, en apposition : « Paris, la Ville Lumière ». |
| `{iconicPlace}` | `lieu_emblematique` | Avec article (« le Colisée ») ; dans les phrases, toujours précédé de « comme » pour éviter « de le ». |
| `{localEvent}` | `evenement_local` | À l’infinitif : « assister au Festival de Cannes ». |
| `{cityAmbiance}` | `ambiance_ville` | Adjectifs au féminin, après « l’ambiance » : « élégante et intemporelle ». |

Les slugs Strapi restent identiques dans toutes les langues (le code filtre dessus).
Ne jamais utiliser une variable que le code ne fournit pas pour cette clé (vérifier la clé anglaise).
Apostrophes : utiliser ’ (typographique) ; une apostrophe droite devant `{` casse le format ICU.

## Étapes pour une nouvelle langue

1. Activer la langue dans Strapi (Settings → Internationalization).
2. Traduire `messages/en.json` en `messages/<langue>.json` (SEO écrit pour la langue, pas mot à mot).
3. Ajouter la langue dans `src/i18n/routing.ts` et `src/app/sitemap.js`.
4. Créer les variantes Strapi : adapter `scripts/i18n-fr/fr_content.json` puis lancer `STRAPI_TOKEN=… python3 scripts/i18n-fr/push_strapi.py` (recopie slugs, prix, images et relations depuis l’anglais).
5. Vérifier la mise en page : `python3 scripts/i18n-fr/layout_scan.py http://localhost:3000 <liste_de_chemins> scan.json` puis `python3 scripts/i18n-fr/layout_report.py scan.json` (compare la langue à l’anglais : textes recouverts, coupés, boutons sur 2 lignes).
6. Raccourcir dans la traduction les textes qui cassent la mise en page.

## Points d’attention connus

- Les cartes pays sous la section « sécurité » remontent de 300 px : la marge sous le texte est gérée par `.cardsBelow` dans `safety.module.css`.
- Les textes alternatifs des photos Strapi sont communs à toutes les langues : traduits à la volée dans `src/app/lib/fleet/vehicle-pages.js`.
- À faire : sélecteur de langue avec drapeaux.
