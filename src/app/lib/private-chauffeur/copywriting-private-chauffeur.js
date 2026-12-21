import { Link } from "@/i18n/nvavigation";

export const getElements = (t, locale) => ({
  Hero: {
    title: t("Hero.title_service"),
  },

  subHero: {
    title: t("Hero.title_paragraph"),

    paragraph: t.rich("Hero.paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link1: (chunks) => (
        <Link href={"/services/airport-transfer"}>{chunks}</Link>
      ),
      link2: (chunks) => <Link href={"/services/luxury-vtc"}>{chunks}</Link>,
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
    optionalTitle: t("Safety.optional_title"),
    optionalParagraph: t.rich("Safety.optional_paragraph", {
      link1: (chunks) => (
        <Link href={"/services/hourly-chauffeur"}>{chunks}</Link>
      ),
      link2: (chunks) => (
        <Link href={"/services/wedding-chauffeur"}>{chunks}</Link>
      ),
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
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
