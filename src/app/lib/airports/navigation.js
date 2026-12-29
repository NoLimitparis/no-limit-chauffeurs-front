import { getLandingServices } from "@/app/lib/landing/navigation";
import { AIRPORTS } from "./catalog";

// Airport pages and their country assignment come from the same catalog as JSON-LD.
const countries = [
  { id: "france", name: "France" },
  { id: "italy", name: "Italy" },
  { id: "spain", name: "Spain" },
  { id: "united_kingdom", name: "United Kingdom" },
];

export function getServicesNavigation(t, airportT, locale) {
  const airportCountries = countries.map(({ id, name }) => ({
    id,
    label: t(`Dropdown_airports.${id}`),
    items: Object.entries(AIRPORTS)
      .filter(([, airport]) => airport.country === name)
      .sort(([, a], [, b]) => a.name.localeCompare(b.name, "en"))
      .map(([slug, airport]) => ({
        href: `/airports/${slug}`,
        label: airportT(`${airport.namespace.slice("Airports.".length)}.metadata.breadcrumb`),
      })),
  }));

  return [
    {
      id: "airport-transfer",
      label: t("Dropdown_services.item1"),
      items: [
        { href: "/services/airport-transfer", label: t("Dropdown_airports.overview") },
        ...airportCountries,
      ],
    },
    { href: "/services/hourly-chauffeur", label: t("Dropdown_services.item2") },
    { href: "/services/private-chauffeur", label: t("Dropdown_services.item3") },
    { href: "/services/luxury-vtc", label: t("Dropdown_services.item4") },
    { href: "/services/wedding-chauffeur", label: t("Dropdown_services.item5") },
    ...getLandingServices(t, locale),
  ];
}
