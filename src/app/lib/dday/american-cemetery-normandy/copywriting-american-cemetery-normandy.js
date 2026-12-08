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
  VisitingHours: {
    title: t("VisitingHours.title"),
    paragraph: t("VisitingHours.paragraph"),
  },
  MemorialAndGraves: {
    title: t("MemorialAndGraves.title"),
    paragraph: t.rich("MemorialAndGraves.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },
  CemeteryEtiquette: {
    title: t("CemeteryEtiquette.title"),
    paragraph: t("CemeteryEtiquette.paragraph"),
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
