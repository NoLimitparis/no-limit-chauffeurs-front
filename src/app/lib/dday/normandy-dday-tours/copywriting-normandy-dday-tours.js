import { Link } from "@/i18n/nvavigation";

export const getTraduction = (t) => ({
  Hero: {
    title: t("Hero.title"),
    paragraph: t.rich("Hero.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
    beforeCta: t("Hero.before_cta"),
    cta: t("Hero.cta"),
  },
  LandingBeaches: {
    title: t("LandingBeaches.title"),
    paragraph: t.rich("LandingBeaches.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      utahBeach: (chunks) => <Link href="/dday/utah-beach">{chunks}</Link>,
      goldBeach: (chunks) => <Link href="/dday/gold-beach">{chunks}</Link>,
    }),
  },
  AmericanCemeteryAndAirborneTrail: {
    title: t("AmericanCemeteryAndAirborneTrail.title"),
    paragraph: t.rich("AmericanCemeteryAndAirborneTrail.paragraph", {
      americanCemetery: (chunks) => <Link href="/dday/american-cemetery-normandy">{chunks}</Link>,
    }),
  },
  PrivateChauffeur: {
    title: t("PrivateChauffeur.title"),
    paragraph: t("PrivateChauffeur.paragraph"),
  },
  FlexibleDepartures: {
    title: t("FlexibleDepartures.title"),
    paragraph: t.rich("FlexibleDepartures.paragraph", {
      normandyFromParis: (chunks) => <Link href="/dday/normandy-tours-from-paris">{chunks}</Link>,
      privateNormandy: (chunks) => <Link href="/dday/private-normandy-tours">{chunks}</Link>,
      omahaBeach: (chunks) => <Link href="/dday/omaha-beach">{chunks}</Link>,
    }),
  },
  Includes: {
    title: t("Includes.title"),
    paragraph: t.rich("Includes.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },
  Travel: {
    title: t("Travel.title"),
    paragraph: t.rich("Travel.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },
  Safety: {
    title: t("Safety.title"),
    paragraph: t("Safety.paragraph"),
  },
  Complementary: {
    title1: t("Complementary.title1"),
    paragraph1: t.rich("Complementary.paragraph1", {
      home: (chunks) => <Link href="/">{chunks}</Link>,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
    title2: t("Complementary.title2"),
    paragraph2: t.rich("Complementary.paragraph2", {
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
    cta: t("Complementary.cta"),
  },
});
