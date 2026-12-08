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
  ChauffeurDayTrip: {
    title: t("ChauffeurDayTrip.title"),
    paragraph: t.rich("ChauffeurDayTrip.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },
  DdaySites: {
    title: t("DdaySites.title"),
    paragraph: t.rich("DdaySites.paragraph", {
      utahBeach: (chunks) => <Link href="/dday/utah-beach">{chunks}</Link>,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },
  OmahaAndPointeDuHoc: {
    title: t("OmahaAndPointeDuHoc.title"),
    paragraph: t.rich("OmahaAndPointeDuHoc.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },
  ArromanchesAndJunoBeach: {
    title: t("ArromanchesAndJunoBeach.title"),
    paragraph: t("ArromanchesAndJunoBeach.paragraph"),
  },
  BayeuxAndCiderCountry: {
    title: t("BayeuxAndCiderCountry.title"),
    paragraph: t("BayeuxAndCiderCountry.paragraph"),
  },
  PrivateOrGroupTours: {
    title: t("PrivateOrGroupTours.title"),
    paragraph: t.rich("PrivateOrGroupTours.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      privateNormandy: (chunks) => <Link href="/dday/private-normandy-tours">{chunks}</Link>,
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
      normandyDday: (chunks) => <Link href="/dday/normandy-dday-tours">{chunks}</Link>,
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
