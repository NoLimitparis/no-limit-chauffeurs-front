import { cityVariables } from "@/app/lib/i18n/place-variables";
import { Link } from "@/i18n/nvavigation";

export const getElements = (t, city) => ({
  Hero: {
    title: t.rich("Hero.title_city", cityVariables(city)),
  },

  subHero: {
    title: t.rich("Hero.title_paragraph_city", cityVariables(city)),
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

      ...cityVariables(city),
    }),
  },

  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph_city", {
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      ...cityVariables(city),
    }),
  },

  Safety: {
    title: t.rich("Safety.title_city", cityVariables(city)),
    paragraph: t.rich("Safety.paragraph_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      ...cityVariables(city),
    }),
  },
  Options: {
    title: t.rich("Options.title_city", cityVariables(city)),
    paragraph: t.rich("Options.paragraph_city", {
      ...cityVariables(city),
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

        ...cityVariables(city),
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
        ...cityVariables(city),
      }),
    },
    PhotoShoot: {
      title: t("Options.PhotoShoot.title"),
      paragraph: t.rich("Options.PhotoShoot.paragraph_city", {
        br: () => <br />,
        ...cityVariables(city),
        link: (chunks) => (
          <Link href={`/services/wedding-chauffeur`}>{chunks}</Link>
        ),
      }),
    },
  },
  Why: {
    PremiumAddons: {
      title: t.rich("Why.Premium_addons.title_city", cityVariables(city)),
      paragraph: t.rich("Why.Premium_addons.paragraph_city", {
        br: () => <br />,
        ...cityVariables(city),
      }),
      alt: t("Why.Premium_addons.alt_icon_pricing"),
    },
    WhyChoose: {
      title: t.rich("Why.WhyChoose.title_city", cityVariables(city)),
      paragraph: t.rich("Why.WhyChoose.paragraph_city", {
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
      alt: t("Why.WhyChoose.alt"),
    },
  },
  HowTo: {
    title: t.rich("HowTo.title_city", cityVariables(city)),
    paragraph: t.rich("HowTo.paragraph_city", {
      br: () => <br />,
      ...cityVariables(city),
    }),

    alt: t("HowTo.alt"),
    button: t("HowTo.button_text"),
  },
  Faq: {
    title: t("Faq.title"),

    Question1: {
      title: t.rich("Faq.Question1.title_city", cityVariables(city)),
      paragraph: t.rich("Faq.Question1.paragraph_city", cityVariables(city)),
    },

    Question2: {
      title: t.rich("Faq.Question2.title_city", cityVariables(city)),
      paragraph: t.rich("Faq.Question2.paragraph_city", {
        ...cityVariables(city),
        br: () => <br />,
      }),
    },
    Question3: {
      title: t.rich("Faq.Question3.title_city", cityVariables(city)),
      paragraph: t.rich("Faq.Question3.paragraph_city", {
        link: (chunks) => (
          <Link href={`/${city.country.slug}/${city.slug}/services/luxury-vtc`}>
            {chunks}
          </Link>
        ),
        ...cityVariables(city),
      }),
    },
    Question4: {
      title: t("Faq.Question4.title"),
      paragraph: t("Faq.Question4.paragraph"),
    },
  },
});
