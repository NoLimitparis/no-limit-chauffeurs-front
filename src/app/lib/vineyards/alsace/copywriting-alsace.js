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
      link: (chunks) => <Link href={"/wine-tours/burgundy"}>{chunks}</Link>,
      link2: (chunks) => (
        <Link href={"/wine-tours/rhone-valley"}>{chunks}</Link>
      ),
    }),
  },

  Safety: {
    firstTitle: t("Safety.title1"),
    firstParagraph: t.rich("Safety.paragraph1", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
    secondTitle: t("Safety.title2"),
    secondParagraph: t.rich("Safety.paragraph2", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link: (chunks) => <Link href={"/tours-in-france"}>{chunks}</Link>,
    }),
    thirdTitle: t("Safety.title3"),
    thirdParagraph: t.rich("Safety.paragraph3", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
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
