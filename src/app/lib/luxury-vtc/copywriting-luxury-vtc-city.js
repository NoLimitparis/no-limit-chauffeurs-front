import { Link } from "@/i18n/nvavigation";

export const getElements = (city, t) => ({
  Hero: {
    title: t.rich("Hero.title_service_city", {
      cityName: city.nom_ville,
    }),
  },

  subHero: {
    title: t("Hero.title_paragraph_city", {
      cityName: city.nom_ville,
    }),
    paragraph: t.rich("Hero.paragraph_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link1: (chunks) => (
        <Link
          href={`/${city.country.slug}/${city.slug}/services/airport-transfer`}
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
      link3: (chunks) => (
        <Link
          href={`/${city.country.slug}/${city.slug}/services/private-chauffeur`}
        >
          {chunks}
        </Link>
      ),

      cityName: city.nom_ville,
      cityAmbiance: city.ambiance_ville,
      iconicPlace: city.lieu_emblematique,
    }),
  },
  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph_city", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      cityName: city.nom_ville,
      iconicPlace: city.lieu_emblematique,
      cityAmbiance: city.ambiance_ville,
      localEvent: city.evenement_local,
      country: city.country.nom_pays,
    }),
  },

  Safety: {
    title: t("Safety.title_city", {
      cityName: city.nom_ville,
    }),
    paragraph: t.rich("Safety.paragraph_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      cityName: city.nom_ville,
      cityAdjective: city.adjectif_ville,
    }),
  },
  Complementary: {
    Limousine: {
      title: t.rich("Complementary.title_limousine_services_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("Complementary.paragraph_limousine_services_city", {
        br: () => <br />,
        strong: (chunks) => <strong>{chunks}</strong>,
        link: (chunks) => (
          <Link
            href={`/${city.country.slug}/${city.slug}/services/private-chauffeur`}
          >
            {chunks}
          </Link>
        ),
        cityName: city.nom_ville,
        cityAmbiance: city.ambiance_ville,
      }),
      alt: t("Complementary.alt_limousine_icon"),
    },

    ComplementaryServices: {
      title: t("Complementary.title_complementary"),
      paragraph: t.rich("Complementary.paragraph_complementary_city", {
        br: () => <br />,
        strong: (chunks) => <strong>{chunks}</strong>,
        link: (chunks) => (
          <Link
            href={`/${city.country.slug}/${city.slug}/services/wedding-chauffeur`}
          >
            {chunks}
          </Link>
        ),
        cityName: city.nom_ville,
        iconicPlace: city.lieu_emblematique,
        cityAmbiance: city.ambiance_ville,
      }),
      alt: t("Complementary.alt_complementary_icon"),
    },
  },

  HowToBook: {
    Limousine: {
      title: t.rich("HowToBook.title_limousine_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("HowToBook.paragraph_limousine_city", {
        br: () => <br />,
        strong: (chunks) => <strong>{chunks}</strong>,
        link: (chunks) => (
          <Link
            href={`/${city.country.slug}/${city.slug}/services/hourly-chauffeur`}
          >
            {chunks}
          </Link>
        ),
        cityName: city.nom_ville,
        cityAmbiance: city.ambiance_ville,
        iconicPlace: city.lieu_emblematique,
      }),
      alt: t("HowToBook.alt_limousine"),
    },

    HowTo: {
      title: t.rich("HowToBook.title_howto_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("HowToBook.paragraph_howto_city", {
        br: () => <br />,
        strong: (chunks) => <strong>{chunks}</strong>,
        cityName: city.nom_ville,
      }),
      alt: t("HowToBook.alt_howto"),
      button: t("HowToBook.button_howto"),
    },
  },

  Faq: {
    Question1: {
      title: t.rich("Faq.Question1.title_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("Faq.Question1.paragraph_city", {
        iconicPlace: city.lieu_emblematique,
        cityName: city.nom_ville,
      }),
    },

    Question2: {
      title: t.rich("Faq.Question2.title_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("Faq.Question2.paragraph_city", {
        cityName: city.nom_ville,
      }),
    },

    Question3: {
      title: t.rich("Faq.Question3.title_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("Faq.Question3.paragraph_city", {
        cityName: city.nom_ville,
      }),
    },

    Question4: {
      title: t.rich("Faq.Question4.title_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("Faq.Question4.paragraph_city", {
        cityName: city.nom_ville,
      }),
    },
  },
});
