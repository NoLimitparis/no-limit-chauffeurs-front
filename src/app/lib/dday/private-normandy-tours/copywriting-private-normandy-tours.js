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
  BespokeItinerary: {
    title: t("BespokeItinerary.title"),
    paragraph: t.rich("BespokeItinerary.paragraph", {
      utahBeach: (chunks) => <Link href="/dday/utah-beach">{chunks}</Link>,
      goldBeach: (chunks) => <Link href="/dday/gold-beach">{chunks}</Link>,
    }),
  },
  PrivateOrGroupTours: {
    title: t("PrivateOrGroupTours.title"),
    paragraph: t.rich("PrivateOrGroupTours.paragraph", {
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
    paragraph: t("Safety.paragraph"),
  },
  Complementary: {
    title1: t("Complementary.title1"),
    paragraph1: t.rich("Complementary.paragraph1", {
      home: (chunks) => <Link href="/">{chunks}</Link>,
    }),
    title2: t("Complementary.title2"),
    paragraph2: t.rich("Complementary.paragraph2", {
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
    cta: t("Complementary.cta"),
  },
});
