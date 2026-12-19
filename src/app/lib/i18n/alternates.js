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
  languages["x-default"] = build(routing.defaultLocale);
  return { canonical: build(locale), languages };
}
