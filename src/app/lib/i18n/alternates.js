// hreflang: every page tells Google its English and French versions
// (and any language added to routing.locales later), so that the right
// one is shown to each visitor. x-default points to the English page.
// The French address uses the French words of routing.pathnames
// (e.g. /en/pricing ↔ /fr/tarifs).
import { routing, localizePath } from "@/i18n/routing";

// canonical: full URL built with the internal route, e.g. https://…/fr/pricing
export function alternatesFor(canonical, locale) {
  const match = canonical.match(new RegExp(`^(.*?)/${locale}(/[^?]*)?(\\?.*)?$`));
  if (!match) return { canonical };
  const [, base, internal = "", query = ""] = match;
  const build = (target) => {
    const path = internal ? localizePath(internal, target) : "";
    return `${base}/${target}${path}${query}`;
  };
  const languages = Object.fromEntries(routing.locales.map((l) => [l, build(l)]));
  // Portuguese is written for Brazil: Google also gets the regional code pt-BR.
  if (languages.pt) languages["pt-BR"] = languages.pt;
  // One German version for Germany, Austria and Switzerland (German SEO report, 19/12/2026).
  if (languages.de) for (const region of ["de-DE", "de-AT", "de-CH"]) languages[region] = languages.de;
  // One Dutch version for the Netherlands and Flanders (Dutch SEO report, 19/12/2026).
  if (languages.nl) for (const region of ["nl-NL", "nl-BE"]) languages[region] = languages.nl;
  // Chinese is written in simplified characters, for mainland China and the Chinese diaspora (Chinese SEO report, 21/12/2026).
  if (languages.zh) for (const region of ["zh-Hans", "zh-CN"]) languages[region] = languages.zh;
  // Indian English (/en-in/): Google gets the regional code en-IN (Indian SEO report, 20/12/2026).
  if (languages["en-in"]) {
    languages["en-IN"] = languages["en-in"];
    delete languages["en-in"];
  }
  // Korean is written for South Korea (Korean SEO report, 21/12/2026).
  if (languages.ko) languages["ko-KR"] = languages.ko;
  // One Turkish version for Turkey and Azerbaijan, where Turkish is widely read (Turkish SEO report, 21/12/2026).
  if (languages.tr) for (const region of ["tr-TR", "tr-AZ"]) languages[region] = languages.tr;
  // One version in standard Arabic for the Gulf countries (Yann, 27/12/2026).
  if (languages.ar) for (const region of ["ar-SA", "ar-AE", "ar-QA", "ar-KW", "ar-BH"]) languages[region] = languages.ar;
  languages["x-default"] = build(routing.defaultLocale);
  return { canonical: build(locale), languages };
}

// Open Graph: a page that sets its own `openGraph` replaces the layout's one
// entirely, so it must repeat these fields (og:locale is it_IT on /it/ pages).
export const ogLocale = (locale) => ({ fr: "fr_FR", it: "it_IT", es: "es_ES", pt: "pt_BR", de: "de_DE", nl: "nl_NL", ru: "ru_RU", zh: "zh_CN", ko: "ko_KR", "en-in": "en_IN", ja: "ja_JP", tr: "tr_TR", ar: "ar_AR" }[locale] ?? "en_GB");
export const ogBase = (locale) => ({ siteName: "No Limit Chauffeur", type: "website", locale: ogLocale(locale) });
