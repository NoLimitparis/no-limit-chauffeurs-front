import { Link } from "@/i18n/nvavigation";

export const getTraduction = (t) => ({
  Hero: {
    title: t("Hero.title"),
    paragraph: t.rich("Hero.paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
    beforeCta: t("Hero.before_cta"),
    cta: t("Hero.cta"),
  },

  About: {
    title1: t("About.title1"),
    paragraph1: t.rich("About.paragraph1", {
      br: () => <br />,
    }),
    title2: t("About.title2"),
    paragraph2: t.rich("About.paragraph2", {
      br: () => <br />,
    }),
    title3: t("About.title3"),
    paragraph3: t.rich("About.paragraph3", {
      br: () => <br />,
    }),
  },

  AboutUs: {
    title: t("AboutUs.title"),
    paragraph: t.rich("AboutUs.paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
    }),
  },

  Services: {
    title1: t("Services.title1"),
    paragraph1: t.rich("Services.paragraph1", {
      br: () => <br />,
    }),
    title2: t("Services.title2"),
    paragraph2: t("Services.paragraph2"),
    titleHow: t("Services.titleHow"),
    howTitle1: t("Services.howTitle1"),
    howParagraph1: t.rich("Services.howParagraph1", {
      br: () => <br />,
      link: (chunks) => (
        <Link href={"/services/airport-transfer"}>{chunks}</Link>
      ),
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
    howTitle2: t("Services.howTitle2"),
    howParagraph2: t.rich("Services.howParagraph2", {
      br: () => <br />,
    }),
    howTitle3: t("Services.howTitle3"),
    howParagraph3: t.rich("Services.howParagraph3", {
      br: () => <br />,
      link: (chunks) => (
        <Link href={"/services/hourly-chauffeur"}>{chunks}</Link>
      ),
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
      link1: (chunks) => (
        <Link href={"/professionals/wedding-planners"}>{chunks}</Link>
      ),
      link2: (chunks) => (
        <Link href={"/professionals/event-organizers"}>{chunks}</Link>
      ),
      link3: (chunks) => (
        <Link href={"/professionals/travel-agencies"}>{chunks}</Link>
      ),
    }),
    alt1: t("Complementary.alt1"),
    title2: t("Complementary.title2"),
    paragraph2: t.rich("Complementary.paragraph2", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
    alt2: t("Complementary.alt2"),
    cta: t("Complementary.cta"),
  },
  Faq: {
    title: t("Faq.title"),

    Question1: {
      question: t("Faq.Question1.question"),
      response: t("Faq.Question1.response"),
    },
    Question2: {
      question: t("Faq.Question2.question"),
      response: t("Faq.Question2.response"),
    },
    Question3: {
      question: t("Faq.Question3.question"),
      response: t("Faq.Question3.response"),
    },
    Question4: {
      question: t("Faq.Question4.question"),
      response: t("Faq.Question4.response"),
    },
  },
});
