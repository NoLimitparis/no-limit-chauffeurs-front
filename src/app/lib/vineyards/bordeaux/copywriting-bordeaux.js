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

  About: {
    title1: t("About.title1"),
    paragraph1: t.rich("About.paragraph1", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link: (chunks) => <Link href={"/wine-tours/loire-valley"}>{chunks}</Link>,
    }),
    title2: t("About.title2"),
    paragraph2: t.rich("About.paragraph2", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link: (chunks) => <Link href={"/wine-tours/burgundy"}>{chunks}</Link>,
    }),
    title3: t("About.title3"),
    paragraph3: t.rich("About.paragraph3", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },

  Safety: {
    title: t("Safety.title"),
    paragraph: t.rich("Safety.paragraph", {
      br: () => <br />,
    }),
  },

  Complementary: {
    title1: t("Complementary.title1"),
    paragraph1: t.rich("Complementary.paragraph1", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
    alt1: t("Complementary.alt1"),
    title2: t("Complementary.title2"),
    paragraph2: t.rich("Complementary.paragraph2", {
      br: () => <br />,
    }),
    alt2: t("Complementary.alt2"),
    cta: t("Complementary.cta"),
  },
});
