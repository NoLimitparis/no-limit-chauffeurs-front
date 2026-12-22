import { Link } from "@/i18n/nvavigation";

export const getElements = (t, city) => ({
  Hero: {
    title: t.rich("Hero.title_city", {
      cityName: city.nom_ville,
    }),
  },

  subHero: {
    title: t.rich("Hero.title_paragraph_city", {
      cityName: city.nom_ville,
    }),
    paragraph: t.rich("Hero.paragraph_city", {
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
      iconicPlace: city.lieu_emblematique,
      citySlogan: city.slogan_ville,
      cityAmbiance: city.ambiance_ville,
    }),
  },

  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph_city", {
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      cityName: city.nom_ville,
      iconicPlace: city.lieu_emblematique,
      cityAmbiance: city.ambiance_ville,
      country: city.country.nom_pays,
    }),
  },

  Safety: {
    title: t.rich("Safety.title_city", {
      cityName: city.nom_ville,
    }),
    paragraph: t.rich("Safety.paragraph_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      cityName: city.nom_ville,
    }),
  },
  Options: {
    title: t.rich("Options.title_city", {
      cityName: city.nom_ville,
    }),
    paragraph: t.rich("Options.paragraph_city", {
      br: () => <br />,
      cityName: city.nom_ville,
      cityAdjective: city.adjectif_ville,
      iconicPlace: city.lieu_emblematique,
    }),
    alt: t("Options.alt_icon_wedding"),

    BridalCar: {
      title: t("Options.BridalCar.title"),
      paragraph: t.rich("Options.BridalCar.paragraph_city", {
        br: () => <br />,
        link: (chunks) => (
          <Link
            href={`/${city.country.slug}/${city.slug}/services/private-chauffeur`}
          >
            {chunks}
          </Link>
        ),

        cityName: city.nom_ville,
      }),
    },

    ShuttleService: {
      title: t("Options.ShuttleService.title"),
      paragraph: t.rich("Options.ShuttleService.paragraph_city", {
        br: () => <br />,
        link: (chunks) => (
          <Link
            href={`/${city.country.slug}/${city.slug}/services/airport-transfer`}
          >
            {chunks}
          </Link>
        ),
        cityName: city.nom_ville,
      }),
    },
    PhotoShoot: {
      title: t("Options.PhotoShoot.title"),
      paragraph: t.rich("Options.PhotoShoot.paragraph_city", {
        br: () => <br />,
        cityName: city.nom_ville,
        iconicPlace: city.lieu_emblematique,
        link: (chunks) => (
          <Link href={`/services/wedding-chauffeur`}>{chunks}</Link>
        ),
        country: city.country.nom_pays,
      }),
    },
  },
  Why: {
    PremiumAddons: {
      title: t.rich("Why.Premium_addons.title_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("Why.Premium_addons.paragraph_city", {
        br: () => <br />,
        cityName: city.nom_ville,
        cityAdjective: city.adjectif_ville,
      }),
      alt: t("Why.Premium_addons.alt_icon_pricing"),
    },
    WhyChoose: {
      title: t.rich("Why.WhyChoose.title_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("Why.WhyChoose.paragraph_city", {
        br: () => <br />,
        link: (chunks) => (
          <Link
            href={`/${city.country.slug}/${city.slug}/services/private-chauffeur`}
          >
            {chunks}
          </Link>
        ),
        cityName: city.nom_ville,
        cityAdjective: city.adjectif_ville,
      }),
      alt: t("Why.WhyChoose.alt"),
    },
  },
  HowTo: {
    title: t.rich("HowTo.title_city", {
      cityName: city.nom_ville,
    }),
    paragraph: t.rich("HowTo.paragraph_city", {
      br: () => <br />,
      cityName: city.nom_ville,
      cityAdjective: city.adjectif_ville,
      iconicPlace: city.lieu_emblematique,
    }),

    alt: t("HowTo.alt"),
    button: t("HowTo.button_text"),
  },
  Faq: {
    title: t("Faq.title"),

    Question1: {
      title: t.rich("Faq.Question1.title_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("Faq.Question1.paragraph_city", {
        cityName: city.nom_ville,
        cityAdjective: city.adjectif_ville,
      }),
    },

    Question2: {
      title: t.rich("Faq.Question2.title_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("Faq.Question2.paragraph_city", {
        localEvent: city.evenement_local,
        cityName: city.nom_ville,
        br: () => <br />,
      }),
    },
    Question3: {
      title: t.rich("Faq.Question3.title_city", {
        cityName: city.nom_ville,
      }),
      paragraph: t.rich("Faq.Question3.paragraph_city", {
        link: (chunks) => (
          <Link href={`/${city.country.slug}/${city.slug}/services/luxury-vtc`}>
            {chunks}
          </Link>
        ),
        cityName: city.nom_ville,
        cityAdjective: city.adjectif_ville,
      }),
    },
    Question4: {
      title: t("Faq.Question4.title"),
      paragraph: t("Faq.Question4.paragraph"),
    },
  },
});
