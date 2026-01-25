import { Link } from "@/i18n/nvavigation";

export const getElements = (t) => ({
  Hero: {
    title: t("Hero.title_service"),
  },

  subHero: {
    title: t("Hero.title_paragraph"),
    paragraph: t.rich("Hero.paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link1: (chunks) => (
        <Link href={"/services/airport-transfer"}>{chunks}</Link>
      ),
      link2: (chunks) => (
        <Link href={"/services/hourly-chauffeur"}>{chunks}</Link>
      ),
      link3: (chunks) => (
        <Link href={"/services/private-chauffeur"}>{chunks}</Link>
      ),
    }),
  },

  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
    }),
  },

  Safety: {
    title: t("Safety.title"),
    paragraph: t.rich("Safety.paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },

  Complementary: {
    Limousine: {
      title: t("Complementary.title_limousine_services"),
      paragraph: t.rich("Complementary.paragraph_limousine_services", {
        br: () => <br />,
        strong: (chunks) => <strong>{chunks}</strong>,
      }),
      alt: t("Complementary.alt_limousine_icon"),
    },

    ComplementaryServices: {
      title: t("Complementary.title_complementary"),
      paragraph: t.rich("Complementary.paragraph_complementary", {
        br: () => <br />,
        strong: (chunks) => <strong>{chunks}</strong>,
        link: (chunks) => (
          <Link href={"/services/wedding-chauffeur"}>{chunks}</Link>
        ),
      }),
      alt: t("Complementary.alt_complementary_icon"),
    },
  },
});
