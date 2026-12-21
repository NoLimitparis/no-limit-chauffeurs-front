import { cityVariables } from "@/app/lib/i18n/place-variables";
import { Link } from "@/i18n/nvavigation";

export const getElements = (city, t) => ({
  Hero: {
    title: t.rich("Hero.title_service_city", cityVariables(city)),
  },

  subHero: {
    title: t("Hero.title_paragraph_city", cityVariables(city)),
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

      ...cityVariables(city),
    }),
  },
  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph_city", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      ...cityVariables(city),
    }),
  },

  Safety: {
    title: t("Safety.title_city", cityVariables(city)),
    paragraph: t.rich("Safety.paragraph_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      ...cityVariables(city),
    }),
  },
  Complementary: {
    Limousine: {
      title: t.rich("Complementary.title_limousine_services_city", cityVariables(city)),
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
        ...cityVariables(city),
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
        ...cityVariables(city),
      }),
      alt: t("Complementary.alt_complementary_icon"),
    },
  },

  HowToBook: {
    Limousine: {
      title: t.rich("HowToBook.title_limousine_city", cityVariables(city)),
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
        ...cityVariables(city),
      }),
      alt: t("HowToBook.alt_limousine"),
    },

    HowTo: {
      title: t.rich("HowToBook.title_howto_city", cityVariables(city)),
      paragraph: t.rich("HowToBook.paragraph_howto_city", {
        br: () => <br />,
        strong: (chunks) => <strong>{chunks}</strong>,
        ...cityVariables(city),
      }),
      alt: t("HowToBook.alt_howto"),
      button: t("HowToBook.button_howto"),
    },
  },

  Faq: {
    Question1: {
      title: t.rich("Faq.Question1.title_city", cityVariables(city)),
      paragraph: t.rich("Faq.Question1.paragraph_city", cityVariables(city)),
    },

    Question2: {
      title: t.rich("Faq.Question2.title_city", cityVariables(city)),
      paragraph: t.rich("Faq.Question2.paragraph_city", cityVariables(city)),
    },

    Question3: {
      title: t.rich("Faq.Question3.title_city", cityVariables(city)),
      paragraph: t.rich("Faq.Question3.paragraph_city", cityVariables(city)),
    },

    Question4: {
      title: t.rich("Faq.Question4.title_city", cityVariables(city)),
      paragraph: t.rich("Faq.Question4.paragraph_city", cityVariables(city)),
    },
  },
});
