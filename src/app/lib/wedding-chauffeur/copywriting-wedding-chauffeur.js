import { Link } from "@/i18n/nvavigation";

export const getElements = (t) => ({
  Hero: {
    title: t("Hero.title"),
  },

  subHero: {
    title: t("Hero.title_paragraph"),
    paragraph: t.rich("Hero.paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link: (chunks) => (
        <Link href={"/services/hourly-chauffeur"}>{chunks}</Link>
      ),
    }),
  },

  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph", {
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },

  Safety: {
    title: t("Safety.title"),
    paragraph: t.rich("Safety.paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },

  Options: {
    title: t("Options.title"),
    paragraph: t.rich("Options.paragraph", {
      br: () => <br />,
    }),
    alt: t("Options.alt_icon_wedding"),

    BridalCar: {
      title: t("Options.BridalCar.title"),
      paragraph: t.rich("Options.BridalCar.paragraph", {
        br: () => <br />,
      }),
    },

    ShuttleService: {
      title: t("Options.ShuttleService.title"),
      paragraph: t.rich("Options.ShuttleService.paragraph", {
        br: () => <br />,
        link: (chunks) => (
          <Link href={"/services/airport-transfer"}>{chunks}</Link>
        ),
      }),
    },
    PhotoShoot: {
      title: t("Options.PhotoShoot.title"),
      paragraph: t.rich("Options.PhotoShoot.paragraph", {
        br: () => <br />,
      }),
    },
  },

  Why: {
    PremiumAddons: {
      title: t("Why.Premium_addons.title"),
      paragraph: t.rich("Why.Premium_addons.paragraph", {
        br: () => <br />,
      }),
      alt: t("Why.Premium_addons.alt_icon_pricing"),
    },
    WhyChoose: {
      title: t("Why.WhyChoose.title"),
      paragraph: t.rich("Why.WhyChoose.paragraph", {
        br: () => <br />,
        link: (chunks) => (
          <Link href={"/services/private-chauffeur"}>{chunks}</Link>
        ),
      }),
      alt: t("Why.WhyChoose.alt"),
    },
  },
  HowTo: {
    title: t("HowTo.title"),
    paragraph: t.rich("HowTo.paragraph", {
      br: () => <br />,
    }),

    alt: t("HowTo.alt"),
    button: t("HowTo.button_text"),
  },
  Faq: {
    title: t("Faq.title"),

    Question1: {
      title: t("Faq.Question1.title"),
      paragraph: t("Faq.Question1.paragraph"),
    },

    Question2: {
      title: t("Faq.Question2.title"),
      paragraph: t.rich("Faq.Question2.paragraph", {
        br: () => <br />,
      }),
    },
    Question3: {
      title: t("Faq.Question3.title"),
      paragraph: t.rich("Faq.Question3.paragraph", {
        link: (chunks) => <Link href={"/services/luxury-vtc"}>{chunks}</Link>,
      }),
    },
    Question4: {
      title: t("Faq.Question4.title"),
      paragraph: t("Faq.Question4.paragraph"),
    },
  },
});
