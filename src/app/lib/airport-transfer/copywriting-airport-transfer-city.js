import { Link } from "@/i18n/nvavigation";

export const getElements = (t, city) => ({
  Hero: {
    title: t.rich("Hero.title_service_city", { cityName: city.nom_ville }),
  },

  subHero: {
    title: t.rich("Hero.title_paragraph_city", {
      cityName: city.nom_ville,
    }),

    paragraph: t.rich("Hero.paragraph_city", {
      cityName: city.nom_ville,
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },

  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      cityName: city.nom_ville,
      citySlogan: city.slogan_ville,
      cityAdjective: city.adjectif_ville,
      localEvent: city.evenement_local,
      cityAmbiance: city.ambiance_ville,
      iconicPlace: city.lieu_emblematique,
    }),
  },

  Safety: {
    title: t.rich("Safety.title_city", {
      cityName: city.nom_ville,
    }),

    paragraph: t.rich("Safety.paragraph_city", {
      cityName: city.nom_ville,
      cityAdjective: city.adjectif_ville,
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
    }),
  },

  Europe: {
    title: t("Europe.title"),
    alt: t("Europe.alt"),
    paragraph: t.rich("Europe.paragraph_city", {
      cityName: city.nom_ville,
      cityAdjective: city.adjectif_ville,
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link1: (chunks) => (
        <Link
          href={`/${city.country.slug}/${city.slug}/services/wedding-chauffeur`}
        >
          {chunks}
        </Link>
      ),
      link2: (chunks) => (
        <Link
          href={`/${city.country.slug}/${city.slug}/services/hourly-chauffeur`}
        >
          {chunks}
        </Link>
      ),
    }),
  },
  ComplementaryPremiumServices: {
    title: t("Complementary_premium_services.title"),
    paragraph: t.rich("Complementary_premium_services.paragraph_city", {
      cityName: city.nom_ville,
      cityAdjective: city.adjectif_ville,
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link1: (chunks) => (
        <Link
          href={`/${city.country.slug}/${city.slug}/services/wedding-chauffeur`}
        >
          {chunks}
        </Link>
      ),
      link2: (chunks) => (
        <Link
          href={`/${city.country.slug}/${city.slug}/services/hourly-chauffeur`}
        >
          {chunks}
        </Link>
      ),
    }),
  },
  Arguments: {
    meetGreetService: {
      title: t(
        "Complementary_premium_services.Arguments.meet_greet_service.title",
      ),
      paragraph: t.rich(
        "Complementary_premium_services.Arguments.meet_greet_service.paragraph_city",
        {
          strong: (chunks) => <strong>{chunks}</strong>,
          citySlogan: city.slogan_ville,
        },
      ),
    },

    flightMonitoring: {
      title: t(
        "Complementary_premium_services.Arguments.flight_monitoring.title",
      ),
      paragraph: t.rich(
        "Complementary_premium_services.Arguments.flight_monitoring.paragraph_city",
        {
          strong: (chunks) => <strong>{chunks}</strong>,
          cityName: city.nom_ville,
        },
      ),
    },

    bodyGuard: {
      title: t("Complementary_premium_services.Arguments.bodyguard.title"),
      paragraph: t.rich(
        "Complementary_premium_services.Arguments.bodyguard.paragraph_city",
        {
          strong: (chunks) => <strong>{chunks}</strong>,
          cityName: city.nom_ville,
        },
      ),
    },
  },
  preBook: {
    pricing: {
      title: t("Pre-book.pricing.title"),
      paragraph: t.rich("Pre-book.pricing.paragraph_city", {
        strong: (chunks) => <strong>{chunks}</strong>,
        br: () => <br />,
        cityName: city.nom_ville,
      }),
      alt: t("Pre-book.pricing.alt_icon_pricing"),
    },

    whyPreBook: {
      title: t.rich("Pre-book.why-pre-book.title_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("Pre-book.why-pre-book.paragraph_city", {
        strong: (chunks) => <strong>{chunks}</strong>,
        br: () => <br />,
        cityName: city.nom_ville,
      }),
      alt: t("Pre-book.why-pre-book.alt_icon_booking"),
    },
  },

  Cta: {
    title: t.rich("Cta.title_city", {
      cityName: city.nom_ville,
    }),
    paragraph: t.rich("Cta.paragraph_city", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      cityName: city.nom_ville,
    }),

    cta: t("Cta.cta"),
  },
});
