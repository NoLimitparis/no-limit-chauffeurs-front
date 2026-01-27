import { Link } from "@/i18n/nvavigation";

export const getElements = (t) => ({
  Hero: {
    title: t("Hero.title"),
  },

  SubHero: {
    title1: t("Hero.title_paragraph1"),
    paragraph1: t.rich("Hero.paragraph1", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link: (chunks) => (
        <Link href={"/services/airport-transfer"}>{chunks}</Link>
      ),
    }),
    title2: t("Hero.title_paragraph2"),
    paragraph2: t.rich("Hero.paragraph2", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link: (chunks) => <Link href={"/services/luxury-vtc"}>{chunks}</Link>,
    }),
  },

  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
    }),
  },

  Safety: {
    title: t("Safety.title"),
    paragraph: t.rich("Safety.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
    }),

    optionalTitle: t("Safety.optional_title"),
    optionalParagraph: t.rich("Safety.optional_paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link: (chunks) => (
        <Link href={"/services/private-chauffeur"}>{chunks}</Link>
      ),
    }),
  },

  Complementary: {
    title: t("Complementary.title"),
    paragraph: t.rich("Complementary.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
    }),
    alt: t("Complementary.alt"),
  },

  WhoIs: {
    title: t("WhoIs.title"),

    Argument1: {
      title: t("WhoIs.Argument1.title"),
      paragraph: t("WhoIs.Argument1.paragraph"),
    },

    Argument2: {
      title: t("WhoIs.Argument2.title"),
      paragraph: t("WhoIs.Argument2.paragraph"),
    },

    Argument3: {
      title: t("WhoIs.Argument3.title"),
      paragraph: t("WhoIs.Argument3.paragraph"),
    },

    Argument4: {
      title: t("WhoIs.Argument4.title"),
      paragraph: t("WhoIs.Argument4.paragraph"),
    },
  },

  HowTo: {
    title: t("howTo.title"),
    paragraph: t.rich("howTo.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
    }),
    button: t("howTo.button"),
    alt: t("howTo.alt"),
  },

  Faq: {
    title: t("Faq.title"),

    Question1: {
      title: t("Faq.Question1.title"),
      paragraph: t.rich("Faq.Question1.paragraph", {
        link: (chunks) => (
          <Link href={"/services/wedding-chauffeur"}>{chunks}</Link>
        ),
      }),
    },

    Question2: {
      title: t("Faq.Question2.title"),
      paragraph: t("Faq.Question2.paragraph"),
    },

    Question3: {
      title: t("Faq.Question3.title"),
      paragraph: t("Faq.Question3.paragraph"),
    },
  },
});
