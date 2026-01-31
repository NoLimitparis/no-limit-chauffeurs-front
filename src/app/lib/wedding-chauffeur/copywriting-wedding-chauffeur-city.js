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
          href={`${city.country.slug}/${city.slug}/services/hourly-chauffeur`}
        >
          {chunks}
        </Link>
      ),

      cityName: city.nom_ville,
      iconicPlace: city.lieu_emblematique,
      citySlogan: city.slogan_ville,
      cityAmbiance: city.amabiance_ville,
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
      cityAmbiance: city.amabiance_ville,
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
    paragraph: t.rich("Options.paragraph", {
      br: () => <br />,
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
          <Link href={"/services/airport-transfer"}>{chunks}</Link>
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
});
