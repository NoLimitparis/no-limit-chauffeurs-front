# Traductions du site No Limit Chauffeur

Guide pour ajouter ou maintenir une langue (français fait le 19/12/2026, italien le 19/12/2026, espagnol à venir).

## Où sont les textes

| Contenu | Emplacement |
|---|---|
| Textes fixes du site (titres, paragraphes, boutons, SEO) | `messages/<langue>.json` (next-intl), mêmes clés que `messages/en.json` |
| Langues actives | `src/i18n/routing.ts` (`locales`) et `src/app/sitemap.js` (`LOCALES`) |
| Pays, villes, véhicules | Strapi : une variante par langue (locale) de chaque fiche |
| Libellés de la page tarifs et des circuits (villes, aéroports, saisons…) | `messages/<langue>.json`, namespace `PricingData` (clé = texte anglais en slug, voir `src/app/lib/i18n/label.js`) |
| CGV | `src/app/lib/legal/cgv-v3-<langue>.json` : FR = original, mot pour mot du PDF officiel. Chaque nouvelle langue reçoit sa traduction de la version française + son PDF (voir « CGV d’une nouvelle langue ») |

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
4. Créer les variantes Strapi : adapter `scripts/i18n-fr/fr_content.json` (italien : `scripts/i18n-it/it_content.json`) puis lancer `STRAPI_TOKEN=… python3 scripts/i18n-<langue>/push_strapi.py` (recopie slugs, prix, images et relations depuis l’anglais). **Sans ces variantes, les pages pays, villes et flotte de la langue sont en 404** : les créer avant de mettre la langue en ligne.
5. Vérifier la mise en page : `python3 scripts/i18n-fr/layout_scan.py http://localhost:3000 <liste_de_chemins> scan.json <langue>` puis `python3 scripts/i18n-fr/layout_report.py scan.json <langue>` (compare la langue à l’anglais : textes recouverts, coupés, boutons sur 2 lignes ; `<langue>` vaut `fr` par défaut).
   Note Tripadvisor : badge officiel, mis à jour par Tripadvisor (rien à changer quand un avis arrive). Texte du lien de secours dans le namespace `Tripadvisor` ; adresse de la fiche et langue du badge dans `src/app/lib/tripadvisor.js` (vérifier que le badge s’affiche dans la nouvelle langue).
6. Raccourcir dans la traduction les textes qui cassent la mise en page.
7. Calendrier du formulaire : ajouter la langue dans `CALENDAR_LOCALES` (`src/app/components/contactPage/DateInput.jsx`). E-mail reçu par le client : ajouter la langue dans `src/api/message/emails/customer-receipt.json` du dépôt backend (sinon il part en anglais).

## Historique : demandes et corrections du 19/12/2026 (Yann, Arthur, Claude)

| Demande | Correction faite |
|---|---|
| Créer `fr.json` conforme à next-intl, ajouter le français dans la config, adapter les variables (ex. « Le Havre » pour « au Havre ») | Fait, avec des règles par variable (voir plus bas) |
| Créer les variantes françaises directement dans Strapi via l'API | Fait par script ; les images des pays manquaient au début (pages pays en erreur 500), corrigé |
| Page détail d'un véhicule (depuis la Flotte) encore en anglais | Tous les textes passés dans les traductions (namespace `VehiclePage`), prix au format français, légendes des photos traduites |
| Menu des destinations : appel API sans la langue | `Navbar.jsx` et `MobileMenu.jsx` : `const locale = useLocale()` (next-intl) et `/api/countries?locale=${locale}` |
| Pages pays : les cartes des villes recouvraient le texte, car le texte au-dessus du bouton passe sur 2 lignes en français | Marge ajoutée (`.cardsBelow` dans `safety.module.css`), l'anglais ne bouge pas |
| Scanner toutes les pages FR et EN pour les textes trop longs ou trop courts | 768 rendus contrôlés ; boutons et titres raccourcis en français (ex. « Demander un devis sur mesure », « Événementiel », « Débarquement en Normandie ») |
| « à Sardaigne », « Découvrez Sardaigne » | Corrigé automatiquement : « en Sardaigne », « la Sardaigne » |
| CGV | Version française originale reprise mot pour mot du PDF V3 |

Tout est fusionné dans main (dernier commit du guide : bf7be49). Le déploiement n'est peut-être pas automatique : vérifier avec Arthur.

## SEO par langue (rapport « Mission SEO – Version française », 17/12/2026)

- **Titres et descriptions** : écrits pour la langue, mot-clé en tête (~60 caractères pour le titre, ~155 pour la description). Rapport gardé dans le projet Claude « Site internet ».
- **Prix dans les descriptions** : jamais écrits à la main. Utiliser les variables `{airportFrom}`, `{hourlyFrom}`, `{includedKm}`, `{ddayFrom}`, `{champagneFrom}` (et `{years}` pour les années d’expérience dans `Home.AboutUs.paragraph`). Elles sont calculées dans `src/app/lib/pricing/seo.js` à partir de la grille (`rates.js`, `tours.js`), au format de la langue (« 1 450 € » en français).
- **Adresses traduites** : `pathnames` dans `src/i18n/routing.ts` (ex. `/fr/tarifs`, `/fr/chauffeur-prive-paris`, `/fr/excursions/debarquement-normandie`). Les anciennes adresses françaises (`/fr/pricing`…) redirigent vers les nouvelles. Les pages Strapi (pays, villes, flotte) gardent leurs slugs. Pour une nouvelle langue, ajouter sa colonne à chaque ligne.
- **hreflang** : `alternatesFor()` (`src/app/lib/i18n/alternates.js`) ajoute à chaque page ses versions dans toutes les langues + `x-default` (anglais). Le plan du site (`sitemap.js`) les liste aussi.
- **Balises de partage** : image par défaut `public/og/no-limit-chauffeur.jpg` et `og:locale` dans `src/app/[locale]/layout.js`. Une page qui définit son propre `openGraph` remplace entièrement celui du layout : y mettre `...ogBase(locale)` (`src/app/lib/i18n/alternates.js`), sinon `og:locale` disparaît.
- **Villes** : les titres et descriptions des pages ville viennent de Strapi (`meta_title`, `meta_description`) ; propositions prêtes dans `scripts/i18n-fr/fr_content.json`.

## Anglais (22/12/2026) : ciblé France, sans oublier l’Europe

- **Mots-clés** (Search Console) : « chauffeur service » et « private driver » + ville, puis « hourly », « limousine / limo service », « luxury car with chauffeur ». Éviter « VTC » et « luxury transportation », que personne ne tape.
- **Qui vise quoi** : l’accueil et les pages service générales = Paris, France & Europe ; les pages ville = leur ville seulement, pour ne pas se concurrencer.
- **Accueil** : `Home.AboutUs.paragraph` peut lier les villes françaises avec `<paris>…</paris>`, `<cannes>`, `<monaco>`, `<sainttropez>`, `<bordeaux>`, `<courchevel>`, `<megeve>`.
- **France et villes** : titres et descriptions dans `scripts/seo-en/content.json`, à envoyer dans Strapi avec `scripts/seo-en/push_strapi.py` (`--dry-run` pour voir avant / après).
- Après une modification de `en.json`, relancer `scripts/i18n-en-in/build_en_in.py` (version indienne).

## Points d’attention connus

- Les cartes pays sous la section « sécurité » remontent de 300 px : la marge sous le texte est gérée par `.cardsBelow` dans `safety.module.css`.
- Les textes alternatifs des photos Strapi sont communs à toutes les langues : traduits à la volée dans `src/app/lib/fleet/vehicle-pages.js`.
- Sélecteur de langue : `src/app/components/layout/LanguageSwitcher.jsx` (drapeaux en SVG, lit `routing.locales`). Pour une nouvelle langue, ajouter son drapeau et son nom dans `FLAGS` et `NAMES`.
- Formulaire de contact, champ téléphone : `src/app/components/contactPage/PhoneInput.jsx`. L'indicatif proposé d'abord suit la langue de la page (`LOCALE_COUNTRY` : fr → +33, it → +39, es → +34, pt → +55 Brésil, de → +49, nl → +31). Pour une nouvelle langue, y ajouter son pays.

## Italien (19/12/2026, rapport « Mission SEO – Version italienne »)

Cible : les Italiens qui cherchent un chauffeur en Italie (Milan, Rome, lac de Côme, Sardaigne, Florence, Portofino) et ceux qui voyagent en France, Suisse, Espagne, Angleterre.

**Règle de Yann pour toutes les langues** : la cible, ce sont les gens qui ont les moyens de se payer un chauffeur, où qu’ils voyagent. En italien, cela veut dire aussi les Italiens aisés qui viennent à Paris, sur la Côte d’Azur, dans les Alpes et en circuit en France. Les titres Google italiens nomment donc Paris et la France à côté de Milan et Rome : « NCC Parigi », « autista privato Parigi », « transfer aeroporto Parigi / Nizza », « Montecarlo » (nom que les Italiens cherchent pour Monaco), « tour dello Champagne da Parigi », « castelli della Loira ».

- **Vouvoiement collectif « voi »** partout (vostro, vi, scoprite, contattateci).
- **Mots-clés** : « NCC » (= VTC de luxe / limousine), « autista privato », « transfer aeroporto » dans les titres, meta et adresses ; « trasferimento » dans le corps du texte. Services : Transfer aeroporto, Autista a disposizione, Autista privato, NCC di lusso, Auto per matrimonio.
- **Les chauffeurs « parlano inglese »** : ne jamais écrire qu’ils parlent italien.
- **Véhicules** : Classe S / Classe E / Classe V. Typographie : apostrophe ’, prix au format italien (« 210 € », « 2,50 € »).
- **Prix des meta** : variables en plus pour l’Italie, calculées depuis la grille : `{malpensaFrom}` (Milan, transfert), `{fiumicinoFrom}` (Rome, transfert), `{italyHourlyFrom}` (Milan, mise à disposition). Florence est moins chère que Fiumicino : « da {fiumicinoFrom} » seulement à côté de Fiumicino.
- **Variables Strapi** : `{cityName, select, Sardegna {in Sardegna} other {a {cityName}}}` et la forme avec article `{cityName, select, Sardegna {la Sardegna} other {{cityName}}}` ; pays « in {country} » (les 5 sont féminins) ; `{cityAdjective}` = « di Parigi », « del Lago di Como » ; `{localEvent}` à l’infinitif (jamais « ad {localEvent} ») ; `{cityAmbiance}` adjectifs au féminin après « l’atmosfera ». Nom Strapi « Como » (pas « Lago di Como »), « Monaco » pour la principauté.
- **Adresses** : `/it/prezzi`, `/it/contatti`, `/it/transfer-aeroporto`, `/it/autista-privato`, `/it/ncc-di-lusso`, `/it/autista-a-disposizione`, `/it/auto-matrimonio-con-autista`, `/it/aeroporti/milano-malpensa`, `/it/aeroporti/roma-fiumicino`…, `/it/tour-sbarco-normandia/…`, `/it/tour-del-vino/…`, `/it/tour-in-francia`, `/it/professionisti/…`. Les aéroports gardent le nom de la ville (comme en français) au lieu de `/it/aeroporti/malpensa` du rapport.
- **Pas encore fait** (demande du rapport) : adresses de villes du type `/it/ncc-milano` et `/it/flotta`. Les slugs Strapi étant communs à toutes les langues, il faudrait une réécriture d’adresses dédiée.
- **CGV** : traduites en italien depuis la version française (`cgv-v3-it.json`, PDF `public/legal/no-limit-chauffeur-cgv-v3-2026-12-22-r3-it.pdf`). Côté italien on télécharge le PDF italien et le PDF anglais.
- **Tarifs des tours** : PDF italien `public/tours/rates/no-limit-chauffeur-private-tours-rates-it.pdf` (voir « Tarifs des tours d’une nouvelle langue ») ; côté italien on télécharge le PDF italien et le PDF anglais. Grille tarifaire générale (`/public/pricing`, page prix et pages véhicules) : encore anglais et français seulement.
- **Strapi** : textes italiens des 5 pays, 22 villes et 6 véhicules dans `scripts/i18n-it/it_content.json`, avec les titres Google du rapport (Milan, Rome, Côme, Sardaigne, Italie).

## Espagnol (20/12/2026, rapport « Mission SEO – Version espagnole »)

Cible (choix de Yann, 20/12) : les gens aisés qui veulent un chauffeur **en Espagne** (Madrid, Barcelone, Marbella/Málaga, Ibiza : les villes du site). Paris et la France viennent ensuite (circuits, aéroports parisiens).

- **Vouvoiement « usted »** partout (su, le, descubra, contáctenos).
- **Mots-clés** : « chófer privado », « traslado aeropuerto », « coche con conductor », « VTC de lujo » (jamais « limusina »), « chófer por horas ». Les chauffeurs « hablan inglés » / « multilingües » : ne jamais écrire qu’ils parlent espagnol.
- **Prix des meta** : variables calculées depuis la grille (`src/app/lib/pricing/seo.js`) : `{madridFrom}`, `{barcelonaFrom}`, `{marbellaFrom}`, `{ibizaFrom}`, `{spainAirportFrom}`, `{spainHourlyFrom}`. Les pages aéroport El Prat et Sabadell passent maintenant `seoValues` à leurs meta (`{barcelonaFrom}`). Une variable n’est utilisable que si la page la passe (voir « Variables venant de Strapi »).
- **Variables Strapi (es)** : `nom_ville` nom seul ; `adjectif_ville` « de Madrid » ; `adjectif_pays` « de España » ; `ambiance_ville` adjectifs au masculin (après « el ambiente ») ; `slogan_ville` avec article (après « en ») ; `lieu_emblematique` avec article ; `evenement_local` à l’infinitif. Textes dans `scripts/i18n-es/es_content.json` (5 pays, 22 villes, 6 véhicules), poussés le 20/12 avec `scripts/i18n-es/push_strapi.py` (jeton fourni par Yann, jamais écrit dans un fichier).
- **Adresses** : `/es/precios`, `/es/contacto`, `/es/traslado-aeropuerto`, `/es/chofer-privado`, `/es/vtc-de-lujo`, `/es/chofer-por-horas`, `/es/coche-boda-con-chofer`, `/es/aeropuertos/barcelona-el-prat`, `/es/aeropuertos/paris-charles-de-gaulle`…, `/es/tour-desembarco-normandia/…`, `/es/rutas-del-vino/…`, `/es/tours-en-francia`, `/es/profesionales/…`, `/es/condiciones-generales-de-venta`.
- **CGV** : `cgv-v3-es.json` + PDF `public/legal/no-limit-chauffeur-cgv-v3-2026-12-22-r3-es.pdf` ; on télécharge le PDF espagnol puis l’anglais. `scripts/i18n-it/cgv_pdf.py` gère maintenant `it` et `es` (dictionnaires ABROAD/OPENING : ajouter la langue suivante).
- **Tarifs des tours** : `scripts/tours-rates/strings-es.json` → `public/tours/rates/no-limit-chauffeur-private-tours-rates-es.pdf`.
- **Formulaire de contact** : indicatif +34 par défaut (`LOCALE_COUNTRY` de `PhoneInput.jsx`).
- **Test local** : le serveur `standalone` renvoie en boucle des 307 sur les adresses traduites (toutes langues, FR compris) ; utiliser `npx next dev` pour contrôler les pages.

## Portugais du Brésil (20/12/2026, rapport « SEO portugais brésilien »)

Cible (choix de Yann, 20/12) : les Brésiliens très aisés (millionnaires, milliardaires) qui voyagent en Europe. SEO général : Paris d’abord, puis la France, puis l’Espagne et l’Italie (et la Suisse, Londres).

- **Préfixe `/pt/`**, `lang="pt-BR"` (`HTML_LANG` de `src/app/layout.js`), hreflang `pt` + `pt-BR` (`alternates.js`), `og:locale` `pt_BR`. Drapeau brésilien et « Português » dans `LanguageSwitcher.jsx`.
- **« você »** partout ; apostrophe typographique ’. Prix au format brésilien : « € 1.450 », « € 2,50 » (`label.js`, `seo.js`).
- **Mots-clés** : « motorista particular », « transfer aeroporto », « carro de luxo com motorista », « carro executivo », « motorista à disposição ». Noms brésiliens : Mônaco, Milão, Madri, Florença, Genebra, Zurique, Costa Azul. Yann a des chauffeurs qui parlent portugais (20/12) : les textes disent « falam português e inglês ».
- **Grammaire des variables Strapi (pt)** : les pays sont tous féminins (« na {country} ») ; pour les villes, un `select` ICU donne « na Sardenha », « no Lago de Como », sinon « em X » : les clés du `select` doivent être exactement le `nom_ville` pt (« Sardenha », « Como »). `adjectif_ville` « de Paris » / « da Sardenha » / « do Lago de Como » ; `adjectif_pays` « da França » ; `ambiance_ville` au masculin (après « do clima ») ; `slogan_ville` et `lieu_emblematique` avec article ; `evenement_local` à l’infinitif. Textes dans `scripts/i18n-pt/pt_content.json`, poussés le 20/12 avec `scripts/i18n-pt/push_strapi.py` (jeton de Yann, jamais écrit dans un fichier).
- **Adresses** : `/pt/precos`, `/pt/contato`, `/pt/transfer-aeroporto`, `/pt/motorista-particular-paris`, `/pt/carro-de-luxo-com-motorista`, `/pt/motorista-a-disposicao`, `/pt/carro-para-casamento`, `/pt/aeroportos/…` (milao-malpensa, roma-fiumicino, londres-heathrow…), `/pt/passeios/…` (Dia D, vinhos-bordeaux, champagne…), `/pt/passeios-na-franca`, `/pt/parceiros/…`, `/pt/condicoes-gerais-de-venda`, `/pt/mapa-do-site`.
- **WhatsApp** : `src/app/lib/contact/whatsapp.js`. En portugais, le bouton ouvre WhatsApp avec un message pré-rempli en portugais (« Olá! Gostaria de um orçamento… ») ; les autres langues gardent le lien habituel.
- **CGV** : `cgv-v3-pt.json` + `public/legal/no-limit-chauffeur-cgv-v3-2026-12-22-r3-pt.pdf` (PDF portugais puis anglais).
- **Tarifs des tours** : `scripts/tours-rates/strings-pt.json` → `public/tours/rates/no-limit-chauffeur-private-tours-rates-pt.pdf`.
- **Formulaire de contact** : indicatif +55 par défaut (`LOCALE_COUNTRY` de `PhoneInput.jsx`).
- **Test local** : définir `NEXT_PUBLIC_API_URL` (adresse Strapi) dans `.env.local` (non versionné), sinon toutes les pages renvoient 500.

## Allemand (20/12/2026, rapport « SEO allemand »)

Cible (choix de Yann, 19/12) : les germanophones (Allemagne, Autriche, Suisse) qui voyagent dans tous les pays du site, la France d’abord, puis l’Italie, l’Espagne, la Suisse et Londres. Pas de clientèle d’affaires en Allemagne. Allemand standard (pas de suisse allemand), mots-clés suisses sur Zurich, Genève et Gstaad (« Limousinenservice », « Chauffeurdienst »).

- **Préfixe `/de/`**, `lang="de"`, hreflang `de` + `de-DE`, `de-AT`, `de-CH` (`alternates.js`), `og:locale` `de_DE`. Drapeau allemand et « Deutsch » dans `LanguageSwitcher.jsx`.
- **« Sie »** partout ; guillemets „…“ ; apostrophe typographique ’. Prix au format allemand : « 1.450 € », « 2,50 € » (`label.js`, `seo.js`).
- **Mots-clés** : « Chauffeurservice », « Privatchauffeur », « Flughafentransfer », « Chauffeur stundenweise », « Limousinenservice ». À éviter : « VTC », « Taxi ». Noms allemands : Mailand, Rom, Florenz, Comer See, Sardinien, Genf, Zürich, Nizza. Les chauffeurs « sprechen fließend Englisch » : ne jamais écrire qu’ils parlent allemand.
- **Mots longs** : grands titres sur photo courts (H1 ≤ 25 caractères : « Transfer Malpensa », « Weintour Elsass »), césure automatique (`hyphens: auto` sur `html[lang="de"]` dans `globals.css`), « E‑Klasse » insécable dans les pages véhicules. Contrôle visuel à 375, 768 et 1440 px obligatoire.
- **Grammaire des variables Strapi (de)** : un `select` ICU donne « in der Schweiz », « auf Sardinien », « auf Ibiza », « am Comer See », sinon « in X » : clés = `nom_ville` / `nom_pays` de (« Sardinien », « Ibiza », « Como », « Schweiz »). `adjectif_pays` au génitif (« Frankreichs », « der Schweiz ») ; `adjectif_ville` « von Paris », « des Comer Sees », « Sardiniens » ; `slogan_ville` au nominatif avec article (après « – ») ; `ambiance_ville` adjectifs sans accord (après « das Flair des Ortes: ») ; `lieu_emblematique` et `evenement_local` avec article, et **toujours féminin, neutre ou pluriel** (nominatif = accusatif, ex. « die Champs-Élysées », « das Kolosseum », « die Paris Fashion Week ») car les phrases les mettent après « rund um » ou « wie ». Textes dans `scripts/i18n-de/de_content.json`, poussés le 20/12 avec `scripts/i18n-de/push_strapi.py` (jeton de Yann, jamais écrit dans un fichier).
- **Adresses** : `/de/preise`, `/de/kontakt`, `/de/flughafentransfer`, `/de/chauffeur-paris`, `/de/limousinenservice`, `/de/chauffeur-stundenweise`, `/de/hochzeitsauto-mit-chauffeur`, `/de/flughaefen/…` (mailand-malpensa, rom-fiumicino, london-heathrow…), `/de/ausfluege/…` (D-Day), `/de/weintouren/…`, `/de/touren-in-frankreich`, `/de/partner/…`, `/de/impressum`, `/de/agb`, `/de/seitenuebersicht`.
- **WhatsApp** : message pré-rempli en allemand (`src/app/lib/contact/whatsapp.js`).
- **CGV** : `cgv-v3-de.json` + `public/legal/no-limit-chauffeur-cgv-v3-2026-12-22-r3-de.pdf` (PDF allemand puis anglais). `cgv_pdf.py` coupe les mots allemands (`hyphens`).
- **Tarifs des tours** : `scripts/tours-rates/strings-de.json` → `public/tours/rates/no-limit-chauffeur-private-tours-rates-de.pdf`.
- **Formulaire de contact** : indicatif +49 par défaut (`LOCALE_COUNTRY` de `PhoneInput.jsx`).
- **Contrôle de mise en page** : les adresses étant traduites, le scan compare chaque page EN à sa page DE d’après le `sitemap.xml` (alternates hreflang).

## Néerlandais (20/12/2026, rapport « SEO néerlandais »)

Cible (rapport validé par Yann, « OUI » du 20/12) : les néerlandophones aisés des Pays-Bas et de Flandre qui voyagent dans tous les pays du site, la France d’abord (Paris, Côte d’Azur, Alpes), puis l’Italie, l’Espagne, la Suisse et Londres. Une seule version `/nl/` pour les deux pays.

- **Préfixe `/nl/`**, `lang="nl"`, hreflang `nl` + `nl-NL` et `nl-BE` (`alternates.js`), `og:locale` `nl_NL`. Drapeau néerlandais et « Nederlands » dans `LanguageSwitcher.jsx`.
- **Vouvoiement « u »** partout ; guillemets ‘…’ ; apostrophe typographique ’ (une apostrophe droite casse l’ICU). Prix au format néerlandais : « € 1.450 », « € 2,50 », signe avant le montant (`BEFORE` de `label.js`, `seo.js`).
- **Mots-clés** : « chauffeur Parijs », « privéchauffeur », « luchthaventransfer », « chauffeursdienst », « chauffeur per uur », « luxe chauffeursdienst », « trouwauto met chauffeur », « skitransfer », « wijntour ». « Taxi » seulement dans le texte (« alternatief voor de taxi »), jamais « limousineservice » ni « VTC » dans les titres. Eurostar / Gare du Nord depuis Amsterdam, Rotterdam, Anvers et Bruxelles. Noms néerlandais : Parijs, Londen, Milaan, Rome, Florence, Comomeer, Sardinië, Genève, Zürich, Nice, Bourgondië, Elzas, Loirevallei. Les chauffeurs « spreken vloeiend Engels » : ne jamais écrire qu’ils parlent néerlandais (question ouverte à Yann).
- **Mots longs** : H1 sur photo ≤ 25 caractères (« Transfer Malpensa », « Wijntour Elzas »), césure automatique (`html[lang="nl"]` dans `globals.css`). Contrôle visuel à 375, 768 et 1440 px.
- **Grammaire des variables Strapi (nl)** : un `select` ICU donne « op Sardinië », « op Ibiza », « aan het Comomeer », sinon « in X » (clés = `nom_ville` nl : « Sardinië », « Ibiza », « Como ») ; pour les pays, « in {country} » suffit. `adjectif_pays` « van Frankrijk » ; `adjectif_ville` « van Parijs », « van het Comomeer » ; `slogan_ville` avec article (après « – ») ; `ambiance_ville` adjectifs (après « de sfeer van de plek: ») ; `lieu_emblematique` et `evenement_local` avec article (« de Champs-Élysées », « het Colosseum »), placés après « rond », « als » ou « zoals ». Textes dans `scripts/i18n-nl/nl_content.json`, à pousser avec `scripts/i18n-nl/push_strapi.py` (jeton de Yann, jamais écrit dans un fichier).
- **Adresses** : `/nl/prijzen`, `/nl/contact`, `/nl/luchthaventransfer`, `/nl/chauffeur-parijs`, `/nl/luxe-chauffeursdienst`, `/nl/chauffeur-per-uur`, `/nl/trouwauto-met-chauffeur`, `/nl/luchthavens/…` (parijs-charles-de-gaulle, milaan-malpensa, londen-heathrow…), `/nl/excursies/…` (D-Day), `/nl/wijntours/…`, `/nl/tours-in-frankrijk`, `/nl/partners/…`, `/nl/juridische-informatie`, `/nl/algemene-voorwaarden`, `/nl/sitemap-overzicht`.
- **Pages aéroports** : générées depuis un modèle commun (mêmes phrases pour les 15 aéroports, données propres à chacun : distance, terminaux, compagnies, conseil). KLM ajoutée aux compagnies de Charles de Gaulle.
- **WhatsApp** : message pré-rempli en néerlandais (`src/app/lib/contact/whatsapp.js`).
- **CGV** : `cgv-v3-nl.json` + `public/legal/no-limit-chauffeur-cgv-v3-2026-12-22-r3-nl.pdf` (PDF néerlandais puis anglais). `cgv_pdf.py` coupe aussi les mots néerlandais.
- **Tarifs des tours** : `scripts/tours-rates/strings-nl.json` → `public/tours/rates/no-limit-chauffeur-private-tours-rates-nl.pdf` (prix « € 1.450 »).
- **Formulaire de contact** : indicatif +31 par défaut (`LOCALE_COUNTRY` de `PhoneInput.jsx`, déjà présent).

## Russe (20/12/2026, rapport « SEO russe »)

Cible (rapport validé par Yann le 20/12) : les russophones très aisés où qu’ils vivent (Dubaï, Chypre, Monaco, Londres, Israël…), d’abord Côte d’Azur et Courchevel, puis Paris et les autres pays du site.

- **Préfixe `/ru/`**, `lang="ru"`, hreflang `ru`, `og:locale` `ru_RU`. Adresses translittérées en latin (`/ru/ceny`, `/ru/aeroporty/…`). Drapeau russe et « Русский » dans `LanguageSwitcher.jsx` (Yann a préféré le drapeau à la pastille « RU », 20/12).
- **Telegram** : bouton Telegram à côté de WhatsApp en russe (`TELEGRAM_LOCALES` dans `src/app/lib/contact/whatsapp.js`, icône `public/navbar/telegram.svg`). Le lien pointe vers le compte Telegram du site (`https://t.me/NoLimitchauffeur`). Les textes disent « WhatsApp или Telegram ». Indicatif +7 par défaut (`PhoneInput.jsx`).
- **Vouvoiement « вы »**. Mots : трансфер, личный водитель, аренда автомобиля с водителем, представительский автомобиль ; jamais лимузин ni такси dans les titres. Les chauffeurs « говорят по-русски и по-английски » (Yann, 20/12 : il peut fournir des chauffeurs russophones).
- **Déclinaisons** : les textes sont écrits dans `scripts/i18n-ru/parts/<espace>.json` avec des marqueurs `⟦v:cityName⟧` (в/на + prépositionnel), `⟦a:…⟧`, `⟦a0:…⟧`, `⟦g:…⟧` pour `cityName`, `city`, `country`. `scripts/i18n-ru/build_ru.py` les transforme en `select` ICU (tables CITIES / COUNTRIES ; Монако, Сен-Тропе, Бордо, Портофино sont invariables ; « на озере Комо ») et écrit `messages/ru.json`. Une nouvelle ville = l’ajouter aux tables.
- **Contrôles** : `python3 scripts/i18n-ru/check_parts.py` (clés, balises, variables : une clé russe n’utilise que des variables que le code passe, c’est-à-dire celles de la clé anglaise) puis `node scripts/i18n-ru/validate.mjs` (chaque texte se compile en ICU).
- **Grammaire des variables Strapi (ru)** : `nom_ville` au nominatif (« Маддалена », « Комо ») ; `adjectif_ville` et `adjectif_pays` au génitif (« Парижа », « Франции »), placés après « из », « для гостей », « в атмосфере » ; `slogan_ville` au nominatif après « — » ; `evenement_local` à l’accusatif après « на » ; `lieu_emblematique` au nominatif après « таких мест, как » ; `ambiance_ville` adjectifs courts neutres après « где всё ». Textes dans `scripts/i18n-ru/ru_content.json`, à pousser avec `scripts/i18n-ru/push_strapi.py` (jeton de Yann, jamais écrit dans un fichier).
- **Mots longs** : H1 sur photo courts, césure automatique (`html[lang="ru"]` dans `globals.css`). Contrôle visuel à 375, 768 et 1440 px.
- **CGV** : `cgv-v3-ru.json` + `public/legal/no-limit-chauffeur-cgv-v3-2026-12-22-r3-ru.pdf` (la version française fait foi, dit l’article 16). **Tarifs des tours** : `scripts/tours-rates/strings-ru.json` → `public/tours/rates/no-limit-chauffeur-private-tours-rates-ru.pdf` (« 1 450 € »).

### Russe : Kazakhstan et pays voisins (21/12/2026)

Yann (21/12) : la version /ru/ doit aussi parler au Kazakhstan et aux pays russophones voisins (Ouzbékistan, Azerbaïdjan, Kirghizistan, Arménie, Géorgie, Biélorussie, Tadjikistan, Moldavie). Pas de version kazakhe ni azérie : ces visiteurs cherchent en russe.

- **Accueil /ru/** : section « Гостям из Казахстана, Узбекистана, Азербайджана… » (`src/app/components/region-welcome/RegionWelcome.jsx`), textes dans `src/app/lib/region/region-welcome.js` (une entrée par langue ; une langue sans entrée n’affiche rien). Aucun vol direct n’est promis.
- **Téléphone** (`PhoneInput.jsx`) : `FEATURED_COUNTRIES.ru` place la Russie et ses voisins en tête de la liste ; `TIMEZONE_COUNTRY` choisit le pays d’après le fuseau horaire du visiteur (Almaty → +7 Kazakhstan, Bakou → +994, Tachkent → +998), après la région du navigateur. Pour la future version turque : ajouter `tr: ["TR", "AZ", …]`.

## Chinois simplifié (21/12/2026, rapport « SEO chinois »)

Cible (rapport validé par Yann le 21/12) : les clients chinois très aisés qui voyagent en Europe, Paris et la France d’abord, puis tous les pays du site. Rapport : https://claude.ai/artifact/AhUbTkvrzMzHmc6oZdELcE

- **Préfixe `/zh/`** (code Strapi « zh », locale « Chinese (zh) »), `lang="zh-Hans"` (`HTML_LANG` dans `src/app/layout.js`), hreflang `zh` + `zh-Hans` + `zh-CN`, `og:locale` `zh_CN`. Adresses en pinyin sans tons (`/zh/jiage`, `/zh/bali-baoche`, `/zh/jichang/bali-daigaole`, `/zh/putaojiu/xiangbin`…). Drapeau chinois et « 中文 » dans `LanguageSwitcher.jsx`. Indicatif +86 par défaut (`PhoneInput.jsx`).
- **Mots** : 包车 (mot central), 接机 / 送机, 机场接送, 私人司机, 专车, 豪华专车 ; jamais 出租车. Voitures : E级, V级, S级, 揽胜, 迈巴赫, 奔驰. Les chauffeurs sont « 英语流利 » : Yann n’a pas de chauffeur qui parle mandarin (21/12).
- **Contact** : WhatsApp pré-rempli en chinois (`whatsapp.js`). WeChat : Yann va créer un compte ; quand il aura l’identifiant et le QR code, ajouter un bouton WeChat en premier sur /zh/ (comme Telegram en russe).
- **Prix** : format anglais « €1,450 » (zh n’est pas dans AFTER/BEFORE de `label.js` ni dans `formatPrice`).
- **Textes** : `scripts/i18n-zh/parts/<espace>.json` + `scripts/i18n-zh/airports_zh.py` → `python3 scripts/i18n-zh/build_zh.py` écrit `messages/zh.json`. Contrôles : `python3 scripts/i18n-zh/check_parts.py`, `node scripts/i18n-zh/validate.mjs`. Pas de déclinaison en chinois.
- **Variables Strapi (zh)** : `nom_ville` / `nom_pays` = nom simple (巴黎) ; `adjectif_ville` / `adjectif_pays` = le même nom (« {cityAdjective}优雅 » → 巴黎优雅) ; `slogan_ville` groupe nominal (光之城) ; `evenement_local` groupe nominal sans verbe, placé après « 为了 » ou « 举办 » (巴黎时装周) ; `ambiance_ville` COMMENCE PAR « 的 » et suit directement le nom de la ville (« {cityName}{cityAmbiance} » → 巴黎的永恒优雅) ; `lieu_emblematique` nom (埃菲尔铁塔). `modele_vehicule` reste en anglais (sert aux formulaires). Textes : `scripts/i18n-zh/zh_content.json`, à pousser avec `STRAPI_TOKEN=… python3 scripts/i18n-zh/push_strapi.py` (jeton de Yann, jamais écrit dans un fichier).
- **Mise en page** : le chinois se coupe entre deux caractères ; `globals.css` (`html[lang="zh-Hans"]`) met `line-break: strict`, pas d’italique, et `word-break: keep-all` sur les boutons (sinon « 全部拒绝 » s’écrit un caractère par ligne). Contrôle 375 / 768 / 1440 px.
- **Polices des PDF** : Noto Sans SC et Noto Serif SC de Fontsource : `cd ~/.cache/cjkfonts && npm pack @fontsource/noto-sans-sc @fontsource/noto-serif-sc` puis décompresser chaque archive dans `fontsource-noto-sans-sc/` et `fontsource-noto-serif-sc/` (ou `CJK_FONTS_DIR=…`). `cgv_pdf.py`, `tours_rates_pdf.py` et `rate_card_pdf.py` les utilisent pour `zh`.
- **CGV** : `cgv-v3-zh.json` + `public/legal/no-limit-chauffeur-cgv-v3-2026-12-22-r3-zh.pdf`. **Tarifs des tours** : `strings-zh.json` → `...-rates-zh.pdf`. **Grille + Alpes** : `scripts/rate-card/strings-zh.json` (« €1,125 », « €90/小时 »).

## Japonais (21/12/2026, rapport « SEO japonais »)

Cible (rapport validé par Yann le 21/12) : « un bon SEO pour tous les voyageurs » japonais qui viennent à Paris, Cannes, Monaco, Saint-Tropez, en Italie, à Madrid… (tous les pays du site). Rapport : https://claude.ai/artifact/96JEF6CSt4ZUqkFchBdTVr

- **Préfixe `/ja/`** (code Strapi « ja », locale « Japanese (ja) »), `lang="ja"`, hreflang `ja`, `og:locale` `ja_JP`. Adresses en romaji (Hepburn simplifié, sans macrons) : `/ja/ryokin`, `/ja/pari-haiya`, `/ja/kuko/pari-sharuru-do-goru`, `/ja/wain-tsua/shanpanyu`… Drapeau japonais et « 日本語 » dans `LanguageSwitcher.jsx`. Indicatif +81 par défaut (`PhoneInput.jsx`).
- **Mots** : ハイヤー (mot central, voiture avec chauffeur haut de gamme), 空港送迎, 貸切, 専属運転手, 運転手付き ; JAMAIS リムジン seul (au Japon, c'est le bus de l'aéroport) ni タクシー. Voitures : Eクラス, Vクラス, Sクラス, レンジローバー, マイバッハ. Les chauffeurs parlent anglais (« 英語が堪能 ») : aucun chauffeur japonais (Yann, 21/12). Vouvoiement poli (です・ます, お客様).
- **Contact** : WhatsApp pré-rempli en japonais (`whatsapp.js`). Pas de compte LINE pour l'instant (question ouverte du rapport).
- **Prix** : format anglais « €1,450 » (ja n'est pas dans AFTER/BEFORE de `label.js`).
- **Textes** : `scripts/i18n-ja/parts/<espace>.json` + `scripts/i18n-ja/airports_ja.py` → `python3 scripts/i18n-ja/build_ja.py` écrit `messages/ja.json`. Contrôles : `python3 scripts/i18n-ja/check_parts.py`, `node scripts/i18n-ja/validate.mjs`. Pas de déclinaison en japonais.
- **Variables Strapi (ja)** : `nom_ville` / `nom_pays` = nom en katakana (パリ) ; `adjectif_ville` / `adjectif_pays` = le même nom (« {cityAdjective}らしい » → パリらしい, « {cityAdjective}の運転手 ») ; `slogan_ville` groupe nominal, cité entre 「」 (光の都) ; `evenement_local` nom d'événement sans verbe (パリ・ファッションウィーク) ; `ambiance_ville` groupe nominal abstrait, placé après « {cityName}の » ou « {cityName}らしい » (時を超えたエレガンス) ; `lieu_emblematique` nom (エッフェル塔). `modele_vehicule` reste en anglais. Textes : `scripts/i18n-ja/ja_content.json`, à pousser avec `STRAPI_TOKEN=… python3 scripts/i18n-ja/push_strapi.py` (jeton de Yann, jamais écrit dans un fichier), une fois la langue « Japanese (ja) » ajoutée dans Strapi.
- **Mise en page** : `globals.css` (`html[lang="ja"]`) met `line-break: strict`, pas d'italique, et `word-break: keep-all` sur les boutons. Contrôle 375 / 768 / 1440 px.
- **Polices des PDF** : Noto Sans JP et Noto Serif JP de Fontsource : `cd ~/.cache/cjkfonts && npm pack @fontsource/noto-sans-jp @fontsource/noto-serif-jp` puis décompresser chaque archive dans `fontsource-noto-sans-jp/` et `fontsource-noto-serif-jp/`. Les trois scripts PDF choisissent la police par la table `CJK_FONTS` (zh → SC, ja → JP) : une nouvelle langue CJK = une ligne de plus.
- **CGV** : `cgv-v3-ja.json` + `public/legal/no-limit-chauffeur-cgv-v3-2026-12-22-r3-ja.pdf`. **Tarifs des tours** : `strings-ja.json` → `...-rates-ja.pdf`. **Grille + Alpes** : `scripts/rate-card/strings-ja.json` (« €1,125 », « €90/時間 »).
- **Après la mise en ligne** (Arthur) : redéployer, déclarer /ja/ dans Google Search Console, et ajouter le site dans Bing Webmaster Tools (Bing ≈ 31 % des recherches au Japon).

## CGV d’une nouvelle langue (règle de Yann, 20/12/2026)

Pour chaque langue ajoutée, les CGV de la partie de cette langue sont dans cette langue, et la version anglaise reste téléchargeable.

1. Traduire `src/app/lib/legal/cgv-v3-fr.json` (l’original) en `cgv-v3-<langue>.json`, même structure, avec en dernier paragraphe de l’article 16 la phrase « cette version est une traduction… en cas de discordance, la version française prévaut ».
2. Faire le PDF dans le style des PDF officiels : `python3 scripts/i18n-it/cgv_pdf.py . <langue> public/legal/no-limit-chauffeur-cgv-v3-<date>-<langue>.pdf "<pied de page>" "<sous-titre de l’en-tête>"` (Playwright + Google Chrome). Relire le PDF page par page.
3. Ajouter la langue dans `translations` de `src/app/lib/legal/cgv-version.json` (nom du fichier + `sha256sum`), et le JSON dans `byLocale` de la page CGV.
4. Messages de la langue : `SalesTerms.download` / `ContactPage.cgv.download` = PDF de la langue, `download_original` = PDF anglais (ordre donné par `src/app/lib/legal/cgvDownloads.js`).

### Modifier les CGV

Changer le texte dans les 13 `cgv-v3-<langue>.json` (français d’abord), avec la nouvelle `effectiveDate` et le nouveau `versionLabel`, puis `SalesTerms.description`. Refaire les 13 PDF sous un **nouveau nom** (`cgv_pdf.py` gère aussi `fr` et `en`) sans supprimer les anciens, et mettre à jour `cgv-version.json` (version, noms, `sha256sum`). Deuxième changement le même jour : ajouter `"revision": "r1"` dans les JSON et `-r1` à la version et aux noms de fichiers. Le backend a le même `src/legal/cgv-version.json` et les PDF anglais et français : **fusionner les deux dépôts en même temps**, sinon le formulaire de contact refuse les demandes.

## Tarifs des tours d’une nouvelle langue (règle de Yann, 20/12/2026)

Comme les CGV : sur chaque circuit et sur la page des tours, la partie d’une langue propose le PDF des tarifs des tours dans cette langue, puis le PDF anglais. Les pages anglaises et françaises gardent anglais + français.

1. Traduire `scripts/tours-rates/strings-it.json` en `strings-<langue>.json` (titre, sous-titre, colonnes, noms et sous-titres des circuits, notes, pied de page). Les villes de départ viennent de `PricingData.departure` des messages de la langue ; les prix sont calculés depuis `src/app/lib/pricing/tours.js` (rien à recopier à la main). Format des prix : comme sur le site (`euroFor` dans `src/app/lib/i18n/label.js`).
2. `python3 scripts/tours-rates/tours_rates_pdf.py . <langue>` (Google Chrome headless) → `public/tours/rates/no-limit-chauffeur-private-tours-rates-<langue>.pdf`. Vérifier qu’il tient sur UNE page et que rien ne déborde.
3. Ajouter le fichier dans `TOURS_RATES_PDF` (`src/app/lib/pricing/tours.js`) ; l’ordre des liens est donné par `toursRatesDownloads`.
4. Messages de la langue : `TourPricing.dl_<langue>` et `TourPricing.dl_en`.
5. Quand les prix des tours changent : régénérer le PDF de chaque langue (les PDF anglais et français d’origine ont été faits à la main dans le même style).

## Calculateur de prix « chauffeur à l’heure » (essai sur Paris, 20/12/2026)
- Composant `src/app/components/pricing/HourlyCalculator.jsx`, calculs dans `src/app/lib/pricing/hourly.js` : prix = heures × tarif horaire de la grille (`rates.js`), km inclus = heures × 20. Aucun prix écrit à la main.
- Placé juste sous la flotte et son bouton « Découvrir nos tarifs » (choix de Yann, 20/12). Affiché sur la page générale chauffeur à l’heure (tarifs de Paris) et sur la page ville listée dans `CALCULATOR_CITIES` (`src/app/[locale]/[country]/[city]/services/hourly-chauffeur/page.js`) : Paris et toutes les villes françaises de la grille (Cannes, Monaco, Saint-Tropez, Bordeaux, Courchevel, Megève). La haute saison s’affiche sous le prix quand la ville en a une. Autre ville = ajouter une ligne (slug Strapi → nom de la ville dans `rates.js`).
- Bouton « Réserver à ce tarif » → `/contact?service=hourly&city=Paris&vehicle=e-class&hours=10` : le formulaire se pré-remplit (service, véhicule, récapitulatif), le prix est recalculé depuis la grille.
- Nouvelle langue : traduire l’espace de messages `HourlyCalculator` et les clés `ContactPage.prefill_title`, `ContactPage.prefill_hourly` (récapitulatif) et `ContactPage.prefill_message` (message poli « Bonjour, je souhaite réserver… », demandé par Yann le 20/12).

## Calculateur de prix d’un trajet (22/12/2026)
- Composant `src/app/components/pricing/TripCalculator.jsx`, sous la flotte des pages « VTC de luxe » et « Chauffeur privé ». Pas de calculateur pour les mariages : sur devis (Yann, 22/12).
- Calculs dans `src/app/lib/pricing/trip.js` : prix = kilomètres × tarif au km (`TRIP_KILOMETRE_RATES`), jamais moins que le prix de transfert de la grille (`rates.js`) pour la ville proche du départ ou de l’arrivée (Paris ailleurs). Écrit sous le prix (Yann, 22/12) : chauffeur, assurance, eau, câbles et chargeurs inclus ; péages et achats demandés par le client refacturés en plus.
- Adresses et distances : service public gratuit de l’IGN (Géoplateforme, sans clé, France seulement), appelé par notre serveur (`src/app/api/trip/`). S’il ne répond pas, le bloc propose un devis.
- « Réserver à ce tarif » → `/contact?service=trip` : les adresses passent par la mémoire du navigateur, jamais par l’adresse de la page.
- Nouvelle langue : traduire `TripCalculator`, `ContactPage.prefill_trip` et `ContactPage.prefill_trip_message`. Vérification : `node --test tests/trip-calculator.test.mjs`.

## Calculateur de transfert aéroport (Charles de Gaulle, Orly, Le Bourget, 22/12/2026)
- Composant `src/app/components/pricing/TransferCalculator.jsx` (même style que le calculateur à l’heure), calculs dans `src/app/lib/pricing/transfer.js` : prix = transfert aéroport de la grille (`rates.js`), identique dans les deux sens. Aucun prix écrit à la main.
- Placé sous la flotte des trois pages aéroport de Paris, et sur la page générale transfert aéroport avec le choix de l’aéroport. Autre aéroport = une ligne dans `TRANSFER_AIRPORTS` (seulement si le transfert de référence de la ville le couvre) + le composant dans sa page + son nom dans `PricingData.names`.
- Bouton « Réserver à ce tarif » → `/contact?service=transfer&airport=orly&direction=from&vehicle=e-class` : service, véhicule, aéroport et message poli pré-remplis.
- Nouvelle langue : traduire les espaces `TransferCalculator` et `TransferRules`, les clés `ContactPage.prefill_transfer`, `prefill_transfer_message`, `prefill_airport` et les trois noms d’aéroport dans `PricingData.names`.
- Attente : `WAITING_RATES` dans `rates.js` (60 €/h ou 90 €/h, CGV article 6.3) ; la ligne près du prix et la fiche PDF suivent la voiture choisie.
- Règles des transferts : `TransferRules.jsx` (messages `TransferRules`), sous la flotte de toutes les pages aéroport et des pages transfert (générale et villes). Mêmes règles dans tous les pays ; à garder conformes à l’article 6 des CGV.
- Fiche PDF par voiture et par langue + fiche des conditions seules (78 fichiers dans `public/transfers/`) : `python3 scripts/transfer-card/transfer_card_pdf.py . [langue…]`, textes dans `scripts/transfer-card/strings.json` et `TransferRules`. À relancer dès qu’un prix ou un de ces textes change. Polices : `@fontsource/montserrat` en plus des polices CJK, dans `~/.cache/cjkfonts/fontsource-montserrat/` (même procédure).

## Grille tarifaire (PDF) d'une nouvelle langue

La page tarifs et les pages véhicules proposent la grille complète (4 pages) et la grille Alpes hiver (1 page).
EN et FR gardent les PDF d'origine (`public/pricing/no-limit-chauffeur-rate-card*.pdf`, faits dans un outil de design ; le paragraphe sur l'attente y a été remplacé avec PyMuPDF le 22/12/2026).
Chaque autre langue propose l'anglais + sa propre version, générée au même style :

1. Copier `scripts/rate-card/strings-it.json` en `strings-<langue>.json` et traduire tous les textes
   (les prix ne sont pas dans ce fichier : grille de la ville = `src/app/lib/pricing/rates.js`, Alpes = `scripts/rate-card/alps.json`).
   Les noms de villes, de pays et de trajets viennent de `messages/<langue>.json` (`PricingData`) : le script s'arrête si l'un manque.
2. `python3 scripts/rate-card/rate_card_pdf.py . <langue>` (Google Chrome requis) → `public/pricing/no-limit-chauffeur-rate-card-<langue>.pdf`
   et `...-alps-winter-<langue>.pdf`. Vérifier que rien ne déborde (4 pages + 1 page).
3. Ajouter la langue à `TRANSLATED` dans `src/app/lib/pricing/rate-cards.js`, et les clés `PricingPage.download_full_local`,
   `download_alps_local`, `VehiclePage.dl_full_local`, `dl_alps_local` dans `messages/<langue>.json`.
4. Si les prix changent dans `rates.js` ou `alps.json`, regénérer les PDF de toutes les langues (et refaire EN/FR d'origine).

Néerlandais (20/12/2026) : `strings-nl.json`, montants au format « € 1.125 », « € 90/u » (heure = « uur ») comme le portugais pour l’ordre du signe €.

Russe (20/12/2026) : `strings-ru.json`, montants « 1 125 € », « 90 €/ч » (heure = « ч »).

## Coréen (/ko/, 21/12/2026, rapport « SEO coréen »)

Cible (Yann, 21/12) : « un bon SEO pour tous les voyageurs » coréens qui viennent à Paris, Cannes, Monaco, Saint-Tropez, en Italie, à Madrid… (tous les pays du site). Rapport : https://claude.ai/artifact/WnjkbNo9dBx7ZYUtGyTkM3

- **Préfixe `/ko/`** (code Strapi « ko », locale « Korean (ko) »), `lang="ko"`, hreflang `ko` + `ko-KR`, `og:locale` `ko_KR`. Adresses en coréen romanisé (`/ko/gagyeok`, `/ko/gonghang-pikeop`, `/ko/paris-jeonyong-gisa`, `/ko/gonghang/paris-charles-de-gaulle`, `/ko/wain-tueo/champagne`…). Drapeau coréen et « 한국어 » dans `LanguageSwitcher.jsx`. Indicatif +82 par défaut (`PhoneInput.jsx`).
- **Mots** : 전용 기사 / 기사 포함 차량, 공항 픽업·샌딩, 시간제 대절, 프라이빗 투어, 의전 차량 ; 택시 seulement pour parler des files de taxis, jamais pour notre service. Les chauffeurs parlent anglais (« 유창한 영어로 소통 », « 영어 가능 »), aucun ne parle coréen (Yann, 21/12). Vouvoiement de politesse (-습니다 / -십시오).
- **Contact** : WhatsApp pré-rempli en coréen (`whatsapp.js`). Pas de KakaoTalk pour l’instant (à ajouter si Yann crée une chaîne).
- **Prix** : format anglais « €1,450 », comme le chinois.
- **Textes** : `scripts/i18n-ko/parts/<espace>.json` + `scripts/i18n-ko/airports_ko.py` → `python3 scripts/i18n-ko/build_ko.py` écrit `messages/ko.json`. Contrôles : `python3 scripts/i18n-ko/check_parts.py`, `node scripts/i18n-ko/validate.mjs`.
- **Particules** : la particule coréenne dépend de la dernière syllabe du mot (을/를, 이/가, 은/는, 으로/로). Après une variable (`{cityName}`, prix…), n’utiliser que des particules invariables : 의, 에서, 에, 까지, 부터, 및. Dans `airports_ko.py`, `josa()` calcule la bonne particule.
- **Variables Strapi (ko)** : `nom_ville` / `nom_pays` = nom simple (파리) ; `adjectif_ville` / `adjectif_pays` = le même nom ; `slogan_ville`, `ambiance_ville`, `evenement_local` = groupes nominaux ; `modele_vehicule` reste en anglais (sert aux formulaires). Textes : `scripts/i18n-ko/ko_content.json`, à pousser avec `STRAPI_TOKEN=… python3 scripts/i18n-ko/push_strapi.py` (jeton de Yann, jamais écrit dans un fichier) une fois la langue « Korean (ko) » ajoutée dans Strapi. Sans cela, pages pays / villes / véhicules /ko/ en 404.
- **Mise en page** : `globals.css` (`html[lang="ko"]`) : `word-break: keep-all` (coupure aux espaces, jamais au milieu d’un mot), `line-break: strict`, et aucune italique (le hangeul n’a pas d’italique, le navigateur penche juste les lettres). Boutons du bandeau cookies sur une ligne (`cookie-banner.module.css`). Contrôle 375 / 768 / 1440 px fait le 21/12 (49 pages fixes).
- **Polices des PDF** : Noto Sans KR et Noto Serif KR de Fontsource, dans `~/.cache/cjkfonts/fontsource-noto-sans-kr/` et `fontsource-noto-serif-kr/` (même procédure que le chinois). Les trois scripts PDF ont une table `CJK_FONTS` (langue → polices) : une nouvelle langue asiatique = une ligne de plus.
- **CGV** : `cgv-v3-ko.json` + `public/legal/no-limit-chauffeur-cgv-v3-2026-12-22-r3-ko.pdf` (l’article 16 précise que la version française prévaut). **Tarifs des tours** : `scripts/tours-rates/strings-ko.json` → `...-rates-ko.pdf`. **Grille + Alpes** : `scripts/rate-card/strings-ko.json` (« €1,125 », « €90/시간 »).
- **Moteurs de recherche** : Naver (le plus utilisé en Corée) + Google. Après mise en ligne : /ko/ dans Google Search Console, Naver Search Advisor et Daum (liste d’Arthur).

## Anglais de l’Inde (/en-in/, 21/12/2026, rapport « SEO Inde »)

Cible (Yann) : les Indiens très aisés qui voyagent en Europe, dans tous les pays du site. Rapport : https://claude.ai/artifact/4osafcnN1CGqYntiYGrXy8

- **Langue** : anglais de l’Inde, pas de hindi. Préfixe `/en-in/`, adresses anglaises (colonne `"en-in"` de `pathnames` = anglais), hreflang `en-IN` (`alternates.js`), `lang="en-IN"` (`HTML_LANG`), `og:locale` `en_IN`. Drapeau indien et « English (India) » dans `LanguageSwitcher.jsx`. Indicatif +91 par défaut (`PhoneInput.jsx`). WhatsApp pré-rempli « Namaste! … » (`whatsapp.js`).
- **Strapi** : pas de locale Strapi pour l’Inde. `src/app/lib/i18n/strapi-locale.js` fait lire les fiches anglaises (`en`) aux pages /en-in/ (pays, villes, véhicules). Tout nouvel appel Strapi doit passer par `strapiLocale(locale)`.
- **Textes** : `messages/en-in.json` est GÉNÉRÉ : `python3 scripts/i18n-en-in/build_en_in.py` part de `messages/en.json`, met l’orthographe britannique (personalised, travelling, centre…) et applique `scripts/i18n-en-in/overrides.json` (textes réécrits pour l’Inde). Après une modification de `en.json`, relancer le script. Le script refuse une clé inconnue, une variable ou balise absente de l’anglais, un titre SEO > 60 caractères, une description SEO > 165, et le mot « Hindi ».
- **Ton (Yann, 21/12)** : anglais avec des mots indiens pour que les visiteurs sentent que c’est fait pour eux : Namaste, swagat hai, parivaar, shaadi, baraat, mehndi, sangeet, yatra, ji, chai, pure veg, Jain, mandir, Atithi Devo Bhava, Shubh yatra, Dhanyavaad. Ne jamais écrire qu’un chauffeur parle hindi : aucun ne le parle (Yann, 20/12). Les chauffeurs parlent anglais.
- **CGV, tarifs des tours, grilles PDF** : versions anglaises (même langue), rien à générer.
- **Search Console** : déclarer /en-in/ (liste d’Arthur).

## Turc (/tr/, 21/12/2026, rapport « SEO turc »)

Cible (Yann, 21/12) : les Turcs aisés (Istanbul, Ankara, Izmir, Bodrum) ET les Azerbaïdjanais de Bakou, qui lisent bien le turc, dans tous les pays du site. Rapport : https://claude.ai/artifact/VWgtmWx7fVDonuh3W4avDT

- **Préfixe `/tr/`** (code Strapi « tr », locale « Turkish (tr) », pas « tr-TR »), `lang="tr"`, hreflang `tr` + `tr-TR` + `tr-AZ` (`alternates.js`), `og:locale` `tr_TR`. Adresses en turc sans lettres turques (`/tr/fiyatlar`, `/tr/havalimani-transferi`, `/tr/paris-ozel-sofor`, `/tr/havalimanlari/paris-charles-de-gaulle`, `/tr/sarap-turlari/sampanya`…). Drapeau turc et « Türkçe » dans `LanguageSwitcher.jsx`. Indicatif +90 par défaut, Azerbaïdjan (+994) en deuxième dans la liste (`FEATURED_COUNTRIES.tr`) et choisi d’après le fuseau horaire à Bakou.
- **Mots** : özel şoför, şoförlü araç kiralama, VIP transfer, havalimanı transferi, saatlik şoför, şoförlü lüks araç, şoförlü gelin arabası ; jamais « taksi » pour notre service, jamais « limuzin » seul. Voitures : E-Serisi, S-Serisi, V-Serisi. Vouvoiement « siz ». Turc simple, sans argot d’Istanbul, pour que les Azerbaïdjanais le lisent facilement.
- **Chauffeurs** : « akıcı İngilizce » : aucun chauffeur ne parle turc ni azéri (Yann, 21/12). Ne rien promettre en turc.
- **Suffixes** : en turc, la fin d’un nom de lieu change selon ses voyelles (Paris’te, Monako’da). Jamais de suffixe collé à une variable (`{cityName}'de` interdit) : après une variable, seulement des mots invariables (için, bölgesinde, genelinde, ile, gibi) ou « {cityName}: … ». Après un nom écrit en dur, suffixe avec apostrophe.
- **Accueil** : section « Bakü’den ve Türkiye’den gelen misafirlerimize » (`REGION_WELCOME.tr` dans `src/app/lib/region/region-welcome.js`).
- **Prix** : « 1.450 € » (`label.js` AFTER tr-TR, `formatPrice` dans `pricing/seo.js`), « 90 €/saat » dans les PDF.
- **Textes** : `scripts/i18n-tr/parts/<espace>.json` + `scripts/i18n-tr/airports_tr.py` → `python3 scripts/i18n-tr/build_tr.py` écrit `messages/tr.json`. Contrôles : `python3 scripts/i18n-tr/check_parts.py`, `node scripts/i18n-tr/validate.mjs`.
- **Variables Strapi (tr)** : `nom_ville` / `nom_pays` = nom turc au nominatif (Paris, Monako, Fransa) ; `adjectif_ville` / `adjectif_pays` = le même nom, placé devant un nom (« {cityAdjective} zarafeti ») ; `slogan_ville`, `ambiance_ville`, `evenement_local`, `lieu_emblematique` = groupes nominaux sans suffixe ; `modele_vehicule` reste en anglais. Textes : `scripts/i18n-tr/tr_content.json`, à pousser avec `STRAPI_TOKEN=… python3 scripts/i18n-tr/push_strapi.py` (jeton de Yann, jamais écrit dans un fichier) AVANT la mise en ligne, sinon pages pays / villes / véhicules /tr/ en 404. Contexte local des villes : `scripts/city-local/content/tr.json` (même script que les autres langues).
- **CGV** : `cgv-v3-tr.json` + `public/legal/no-limit-chauffeur-cgv-v3-2026-12-22-r3-tr.pdf` (la version française prévaut). **Tarifs des tours** : `scripts/tours-rates/strings-tr.json`. **Grille + Alpes** : `scripts/rate-card/strings-tr.json`.
- **Moteurs** : Google (73 % en Turquie, 97 % en Azerbaïdjan) + Yandex (25 % en Turquie). Après mise en ligne (Arthur) : redéployer, déclarer /tr/ dans Google Search Console et Yandex Webmaster.

## Arabe (/ar/, 27/12/2026) : première langue de droite à gauche

Cible (Yann, 27/12) : clients d’Arabie saoudite, de Dubaï et Abou Dabi, du Qatar, de Bahreïn et du Koweït, dans tous les pays du site. Une seule version, en arabe standard.

- **Préfixe `/ar/`** (code Strapi « ar »), `lang="ar" dir="rtl"`, adresses en lettres latines (`/ar/asaar`, `/ar/matarat/…`, `/ar/jawalat/…`). « العربية » avec un badge neutre « ع » (aucun drapeau). Indicatif +966 par défaut, remplacé par celui des Émirats, du Qatar, du Koweït ou de Bahreïn d’après le fuseau horaire du visiteur.
- **Chauffeurs** : anglophones d’abord, arabophones à la demande (Yann, 27/12).
- **Mots** : سائق خاص، سيارة مع سائق، خدمة ليموزين، توصيل المطار ; jamais « تاكسي » pour notre service. Vouvoiement pluriel (أنتم). Chiffres latins, « زيادة 20% ».
- **CSS (vaut pour tout nouveau composant)** : seulement des propriétés logiques (`margin-inline-start`, `inset-inline-end`, `border-end-end-radius`, `text-align: start`…), jamais `left` / `right`. Les langues de gauche à droite ne changent pas, l’arabe se retourne seul. Exceptions propres à l’arabe : `src/app/styles/arabic.css` (polices, téléphone, calendrier, flèches) ou `:global(html[dir="rtl"])` dans le module. Une flèche « vers l’avant » du menu porte `data-arrow="forward"`.
- **Texte latin dans une phrase arabe** : prix, téléphones et adresses postales sont entourés des caractères invisibles U+2066 et U+2069, sinon le signe € ou le « + » passe du mauvais côté. `build_ar.py`, `euroFor` / `euroCentsFor` et `scripts/i18n-ar/pdf_arabic.py` le font pour les prix.
- **Modifier un texte** : `scripts/i18n-ar/parts/<espace>.json`, puis `python3 scripts/i18n-ar/build_ar.py` (écrit `messages/ar.json`), `python3 scripts/i18n-ar/check_parts.py` et `node scripts/i18n-ar/validate.mjs`.
- **Strapi** : `scripts/i18n-ar/ar_content.json` (33 fiches, `STRAPI_TOKEN=… python3 scripts/i18n-ar/push_strapi.py`) et `scripts/city-local/content/ar.json` (22 villes, `python3 scripts/city-local/push_strapi.py ar`), à pousser AVANT la mise en ligne, sinon les pages pays, villes et véhicules /ar/ sont en 404.
- **PDF** : mêmes générateurs que les autres langues, avec les réglages communs de `scripts/i18n-ar/pdf_arabic.py`.
- **À faire relire par un arabophone** : aucun natif n’a encore relu les textes ni les CGV.
