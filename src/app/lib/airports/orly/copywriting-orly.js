import { Link } from "@/i18n/nvavigation";

export const getTraduction = (t) => ({
  Hero: { title: t("Hero.title") },
  Intro: {
    title: t("Intro.title"),
    paragraph: t.rich("Intro.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
      PrivateChauffeur: (chunks) => <Link href="/france/city-paris/services/private-chauffeur">{chunks}</Link>,
    }),
  },
  Navigation: {
    title: t("Navigation.title"),
    paragraph: t.rich("Navigation.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
    }),
  },
  Travel: {
    title: t("Travel.title"),
    paragraph: t.rich("Travel.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
      home: (chunks) => <Link href="/">{chunks}</Link>,
    }),
  },
  Safety: {
    title: t("Safety.title"),
    paragraph: t.rich("Safety.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
    }),
  },
  Complementary: {
    title: t("Complementary.title"),
    paragraph: t.rich("Complementary.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
      WeddingChauffeur: (chunks) => <Link href="/france/city-paris/services/wedding-chauffeur">{chunks}</Link>,
      HourlyChauffeur: (chunks) => <Link href="/france/city-paris/services/hourly-chauffeur">{chunks}</Link>,
    }),
  },
  MeetGreet: {
    title: t("MeetGreet.title"),
    paragraph: t.rich("MeetGreet.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
    }),
  },
  FlightMonitoring: {
    title: t("FlightMonitoring.title"),
    paragraph: t.rich("FlightMonitoring.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
    }),
  },
  Bodyguard: {
    title: t("Bodyguard.title"),
    paragraph: t.rich("Bodyguard.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
    }),
  },
  Vip: {
    title: t("Vip.title"),
    paragraph: t.rich("Vip.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
    }),
  },
  Pricing: {
    title: t("Pricing.title"),
    paragraph: t.rich("Pricing.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
      contact: (chunks) => <Link href="/contact">{chunks}</Link>,
    }),
  },
  PreBook: {
    title: t("PreBook.title"),
    paragraph: t.rich("PreBook.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
    }),
  },
  Booking: {
    title: t("Booking.title"),
    paragraph: t.rich("Booking.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
      contact: (chunks) => <Link href="/contact">{chunks}</Link>,
    }),
  },
  OtherAirports: {
    title: t("OtherAirports.title"),
    paragraph: t.rich("OtherAirports.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      underline: (chunks) => <u>{chunks}</u>,
      airportCharlesDeGaulle: (chunks) => <Link href="/airports/charles-de-gaulle">{chunks}</Link>,
      airportLeBourget: (chunks) => <Link href="/airports/le-bourget">{chunks}</Link>,
      AirportTransfer: (chunks) => <Link href="/france/city-paris/services/airport-transfer">{chunks}</Link>,
    }),
  },
});
