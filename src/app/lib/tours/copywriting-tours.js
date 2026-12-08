import { Link } from "@/i18n/nvavigation";
import { wineTours, ddayTours } from "./destinations";

export const getTraduction = (t) => {
  const block = (name, href = "/") => ({
    title: t(`${name}.title`),
    paragraph: t.rich(`${name}.paragraph`, {
      strong: (chunks) => <strong>{chunks}</strong>,
      link: (chunks) => <Link href={href}>{chunks}</Link>,
    }),
  });
  const cards = (name, kind, destinations) => destinations.map((destination) => ({
    ...destination,
    ...block(`${name}.${destination.slug}`, destination.href),
    cta: t(`${kind}.button`, { destination: t(`${name}.${destination.slug}.title`) }),
  }));
  return {
    Hero: { ...block("Hero"), beforeCta: t("Hero.beforeCta"), cta: t("Hero.cta") },
    Navigation: { wine: t("Navigation.wine"), dday: t("Navigation.dday") },
    Wine: { ...block("Wine"), cards: cards("WineCards", "Wine", wineTours) },
    Dday: { ...block("Dday"), cards: cards("DdayCards", "Dday", ddayTours) },
    Includes: block("Includes"),
    Travel: block("Travel"),
    Safety: block("Safety"),
    Why: block("Why"),
    Booking: { ...block("Booking", "/contact"), cta: t("Booking.cta") },
  };
};
