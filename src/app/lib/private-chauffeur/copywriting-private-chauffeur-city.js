import { cityVariables } from "@/app/lib/i18n/place-variables";
import { Link } from "@/i18n/nvavigation";

export const getElements = (t, city, locale) => ({
  Hero: {
    title: t.rich("Hero.title_service_city", cityVariables(city)),
  },

  subHero: {
    title: t.rich("Hero.title_paragraph_city", cityVariables(city)),

    paragraph: t.rich("Hero.paragraph_city", {
      ...cityVariables(city),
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
        <Link href={`/${city.country.slug}/${city.slug}/services/luxury-vtc`}>
          {chunks}
        </Link>
      ),
    }),
  },

  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      ...cityVariables(city),
    }),
  },

  SafetyService: {
    title: t.rich("Safety.title_city", cityVariables(city)),
    paragraph: t.rich("Safety.paragraph_city", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      ...cityVariables(city),
    }),
    optionalTitle: t.rich("Safety.optional_title_city", cityVariables(city)),
    optionalParagraph: t.rich("Safety.optional_paragraph_city", {
      link1: (chunks) => (
        <Link
          href={`/${city.country.slug}/${city.slug}/services/hourly-chauffeur`}
        >
          {chunks}
        </Link>
      ),
      link2: (chunks) => (
        <Link
          href={`/${city.country.slug}/${city.slug}/services/wedding-chauffeur`}
        >
          {chunks}
        </Link>
      ),
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      ...cityVariables(city),
    }),
  },

  Destinations: {
    title: t.rich("Destinations.title", {
      br: () => <br />,
    }),
    paragraph: t.rich("Destinations.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link1: (chunks) => (
        <Link href={locale.startsWith("en") ? "/france" : "/"}>{chunks}</Link>
      ),
      link2: (chunks) => (
        <Link href={locale.startsWith("en") ? "/spain" : "/"}>{chunks}</Link>
      ),
      link3: (chunks) => (
        <Link href={locale.startsWith("en") ? "/italy" : "/"}>{chunks}</Link>
      ),
      link4: (chunks) => (
        <Link href={locale.startsWith("en") ? "/england" : "/"}>{chunks}</Link>
      ),
      link5: (chunks) => (
        <Link href={locale.startsWith("en") ? "/switzerland" : "/"}>{chunks}</Link>
      ),
    }),
    alt: t("Destinations.alt"),
  },

  Complementary: {
    title: t.rich("Complementary.title", {
      br: () => <br />,
    }),
    paragraph: t.rich("Complementary.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
    }),
    alt: t("Destinations.alt"),
  },

  Booking: {
    title: t("Booking.title"),
    paragraph: t.rich("Booking.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
    }),
    alt: t("Booking.alt_icon_booking"),
  },
});
