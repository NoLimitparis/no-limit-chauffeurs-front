import { Link } from "@/i18n/nvavigation";

export const getElements = (t, city) => ({
  Hero: {
    title: t.rich("Hero.title_city", {
      cityName: city.nom_ville,
    }),
  },

  SubHero: {
    title1: t.rich("Hero.title_paragraph1_city", {
      cityName: city.nom_ville,
    }),
    paragraph1: t.rich("Hero.paragraph1_city", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link1: (chunks) => (
        <Link
          href={`/${city.country.slug}/${city.slug}/services/private-chauffeur`}
        >
          {chunks}
        </Link>
      ),
      link2: (chunks) => (
        <Link
          href={`/${city.country.slug}/${city.slug}/services/airport-transfer`}
        >
          {chunks}
        </Link>
      ),

      cityName: city.nom_ville,
      localEvent: city.evenement_local,
      iconicPlace: city.lieu_emblematique,
      cityAmbiance: city.ambiance_ville,
    }),
    title2: t("Hero.title_paragraph2"),
    paragraph2: t.rich("Hero.paragraph2_city", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link: (chunks) => (
        <Link href={`/${city.country.slug}/${city.slug}/services/luxury-vtc`}>
          {chunks}
        </Link>
      ),
      cityName: city.nom_ville,
      cityAmbiance: city.ambiance_ville,
    }),
  },

  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph_city", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      cityName: city.nom_ville,
      localEvent: city.evenement_local,
      cityAmbiance: city.ambiance_ville,
      iconicPlace: city.lieu_emblematique,
      country: city.country.nom_pays,
    }),
  },
});
