import { cityVariables } from "@/app/lib/i18n/place-variables";
import { Link } from "@/i18n/nvavigation";

export const getElements = (t, city) => ({
  Hero: {
    title: t.rich("Hero.title_city", cityVariables(city)),
  },

  SubHero: {
    title1: t.rich("Hero.title_paragraph1_city", cityVariables(city)),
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

      ...cityVariables(city),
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
    title: t.rich("Safety.title_city", cityVariables(city)),
    paragraph: t.rich("Safety.paragraph_city", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      ...cityVariables(city),
    }),

    optionalTitle: t.rich("Safety.optional_title_city", cityVariables(city)),
    optionalParagraph: t.rich("Safety.optional_paragraph_city", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link: (chunks) => (
        <Link
          href={`/${city.country.slug}/${city.slug}/services/private-chauffeur`}
        >
          {chunks}
        </Link>
      ),
      ...cityVariables(city),
    }),
  },

  Complementary: {
    title: t("Complementary.title"),
    paragraph: t.rich("Complementary.paragraph_city", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      ...cityVariables(city),
    }),
    alt: t("Complementary.alt"),
  },

  WhoIs: {
    title: t("WhoIs.title"),

    Argument1: {
      title: t("WhoIs.Argument1.title"),
      paragraph: t.rich("WhoIs.Argument1.paragraph_city", cityVariables(city)),
    },

    Argument2: {
      title: t("WhoIs.Argument2.title"),
      paragraph: t.rich("WhoIs.Argument2.paragraph_city", cityVariables(city)),
    },

    Argument3: {
      title: t("WhoIs.Argument3.title"),
      paragraph: t.rich("WhoIs.Argument3.paragraph_city", cityVariables(city)),
    },

    Argument4: {
      title: t("WhoIs.Argument4.title"),
      paragraph: t("WhoIs.Argument4.paragraph"),
    },
  },

  HowTo: {
    title: t.rich("howTo.title_city", cityVariables(city)),
    paragraph: t.rich("howTo.paragraph_city", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      ...cityVariables(city),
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
          <Link
            href={`/${city.country.slug}/${city.slug}/services/wedding-chauffeur`}
          >
            {chunks}
          </Link>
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
