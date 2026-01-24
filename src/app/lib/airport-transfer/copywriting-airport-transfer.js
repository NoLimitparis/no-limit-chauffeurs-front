export const getElements = (t) => ({
  Hero: {
    title: t("Hero.title_service"),
  },

  subHero: {
    title: t("Hero.title_paragraph"),

    paragraph: t.rich("Hero.paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },

  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },

  SafetyService: {
    title: t("Safety.title"),
    paragraph: t.rich("Safety.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
    }),
  },

  Europe: {
    title: t("Europe.title"),
    alt: t("Europe.alt"),
    paragraph: t.rich("Europe.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
    }),
  },

  ComplementaryPremiumServices: {
    title: t("Complementary_premium_services.title"),
    paragraph: t.rich("Complementary_premium_services.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },

  Arguments: {
    meetGreetService: {
      title: t(
        "Complementary_premium_services.Arguments.meet_greet_service.title",
      ),
      paragraph: t.rich(
        "Complementary_premium_services.Arguments.meet_greet_service.paragraph",
        {
          strong: (chunks) => <strong>{chunks}</strong>,
        },
      ),
    },

    flightMonitoring: {
      title: t(
        "Complementary_premium_services.Arguments.flight_monitoring.title",
      ),
      paragraph: t.rich(
        "Complementary_premium_services.Arguments.flight_monitoring.paragraph",
        {
          strong: (chunks) => <strong>{chunks}</strong>,
        },
      ),
    },

    bodyGuard: {
      title: t("Complementary_premium_services.Arguments.bodyguard.title"),
      paragraph: t.rich(
        "Complementary_premium_services.Arguments.bodyguard.paragraph",
        {
          strong: (chunks) => <strong>{chunks}</strong>,
        },
      ),
    },
  },

  preBook: {
    pricing: {
      title: t("Pre-book.pricing.title"),
      paragraph: t.rich("Pre-book.pricing.paragraph", {
        strong: (chunks) => <strong>{chunks}</strong>,
        br: () => <br />,
      }),
      alt: t("Pre-book.pricing.alt_icon_pricing"),
    },

    whyPreBook: {
      title: t("Pre-book.why-pre-book.title"),
      paragraph: t.rich("Pre-book.why-pre-book.paragraph", {
        strong: (chunks) => <strong>{chunks}</strong>,
        br: () => <br />,
      }),
      alt: t("Pre-book.why-pre-book.alt_icon_booking"),
    },
  },

  Cta: {
    title: t("Cta.title"),
    paragraph: t.rich("Cta.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
    }),

    cta: t("Cta.cta"),
  },
});
