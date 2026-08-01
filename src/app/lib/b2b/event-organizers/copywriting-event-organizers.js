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
    paragraph3: t("About.paragraph3"),
  },

  AboutUs: {
    title: t("AboutUs.title"),
    paragraph: t.rich("AboutUs.paragraph", {
      br: () => <br />,
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },

  Services: {
    title1: t("Services.title1"),
    paragraph1: t.rich("Services.paragraph1", {
      br: () => <br />,
    }),

    title2: t("Services.title2"),
    paragraph2: t.rich("Services.paragraph2", {
      br: () => <br />,
    }),

    title3: t("Services.title3"),
    paragraph3: t("Services.paragraph3"),

    title4: t("Services.title4"),
    paragraph4: t("Services.paragraph4"),

    titleHow: t("Services.titleHow"),

    howTitle1: t("Services.howTitle1"),
    howParagraph1: t("Services.howParagraph1"),

    howTitle2: t("Services.howTitle2"),
    howParagraph2: t.rich("Services.howParagraph2", {
      br: () => <br />,
    }),

    howTitle3: t("Services.howTitle3"),
    howParagraph3: t("Services.howParagraph3"),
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
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link1: (chunks) => (
        <Link href={"/professionals/wedding-planners"}>{chunks}</Link>
      ),
      link2: (chunks) => (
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

    Question5: {
      question: t("Faq.Question5.question"),
      response: t("Faq.Question5.response"),
    },

    Question6: {
      question: t("Faq.Question6.question"),
      response: t("Faq.Question6.response"),
    },
  },
});
