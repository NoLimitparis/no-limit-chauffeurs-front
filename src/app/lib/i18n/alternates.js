// hreflang: every page tells Google its English and French versions
// (and any language added to routing.locales later), so that the right
// one is shown to each visitor. x-default points to the English page.
import { routing } from "@/i18n/routing";

export function alternatesFor(canonical, locale) {
  const swap = (target) =>
    canonical.replace(new RegExp(`/${locale}(?=/|$|\\?)`), `/${target}`);
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, swap(l)]),
  );
  languages["x-default"] = swap(routing.defaultLocale);
  return { canonical, languages };
}
