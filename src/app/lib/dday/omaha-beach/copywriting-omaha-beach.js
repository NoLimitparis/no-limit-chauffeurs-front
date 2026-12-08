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
  BeachAndBluffs: {
    title: t("BeachAndBluffs.title"),
    paragraph: t.rich("BeachAndBluffs.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },
  CemeteryAndMuseum: {
    title: t("CemeteryAndMuseum.title"),
    paragraph: t.rich("CemeteryAndMuseum.paragraph", {
      americanCemetery: (chunks) => <Link href="/dday/american-cemetery-normandy">{chunks}</Link>,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },
  VisitDuration: {
    title: t("VisitDuration.title"),
    paragraph: t.rich("VisitDuration.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      normandyFromParis: (chunks) => <Link href="/dday/normandy-tours-from-paris">{chunks}</Link>,
    }),
  },
  PrivateOrSmallGroupTours: {
    title: t("PrivateOrSmallGroupTours.title"),
    paragraph: t.rich("PrivateOrSmallGroupTours.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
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
    paragraph: t.rich("Safety.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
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
