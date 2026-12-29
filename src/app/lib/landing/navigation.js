import { LANDING_LOCALES } from "./locales";
import { ddayTours, wineTours } from "@/app/lib/tours/destinations";

// Menu entries of the December 2026 pages, shared by desktop, mobile and the France page.
// A language without these pages yet keeps its previous menu.
const has = (locale) => LANDING_LOCALES.includes(locale);
const entries = (t, group, links) => links.map(([id, href]) => ({ href, label: t(`${group}.${id}`) }));

export const FRANCE_EVENTS = [
  { id: "roland_garros", href: "/events/roland-garros-chauffeur", photo: "rol-hero" },
  { id: "air_show", href: "/events/paris-air-show-chauffeur", photo: "air-hero" },
  { id: "arc", href: "/events/prix-de-l-arc-de-triomphe-chauffeur", photo: "arc-hero" },
  { id: "art_basel", href: "/events/art-basel-paris-chauffeur", photo: "art-hero" },
];

// Page gathering the events of France.
export const FRANCE_EVENTS_PATH = "/events/france";

// Private tours shown with the events of France; their names are those of the tours page.
const tour = (list, group, slug) => {
  const { href, image } = list.find((item) => item.slug === slug);
  return { id: slug, href, image, labelKey: `${group}.${slug}.title` };
};
export const FRANCE_TOURS = [
  tour(ddayTours, "DdayCards", "normandy-dday-tours"),
  tour(wineTours, "WineCards", "champagne"),
  tour(wineTours, "WineCards", "loire-valley"),
];

// Events by country: a new country is one more entry with its own items.
export const getEventsNavigation = (t, locale) => has(locale) ? [
  {
    id: "events-france",
    label: t("Dropdown_events.france"),
    items: entries(t, "Dropdown_events", [
      ["overview", FRANCE_EVENTS_PATH],
      ...FRANCE_EVENTS.map(({ id, href }) => [id, href]),
    ]),
  },
] : [];

export const getLandingServices = (t, locale) => has(locale) ? entries(t, "Dropdown_services", [
  ["holidays", "/services/chauffeur-hire-holidays"],
  ["concierge", "/services/luxury-concierge-service"],
  ["shopping", "/services/luxury-shopping-chauffeur"],
]) : [];

export const getProfessionalsNavigation = (t, locale) => [
  ...entries(t, "Dropdown_professionals", [
    ["item1", "/professionals/wedding-planners"],
    ["item2", "/professionals/event-organizers"],
    ["item3", "/professionals/travel-agencies"],
    ["item4", "/professionals/conciergeries"],
  ]),
  ...(has(locale) ? entries(t, "Dropdown_professionals", [
    ["corporate", "/professionals/corporate-transportation"],
    ["roadshow", "/professionals/financial-roadshow"],
  ]) : []),
];
