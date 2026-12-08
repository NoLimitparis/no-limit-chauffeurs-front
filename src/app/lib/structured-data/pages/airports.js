import { getLocale, getTranslations } from "next-intl/server";
import { graph, webPageNode, breadcrumbNode, serviceNode, url } from "../builders";

const AIRPORTS = {
  "london-stansted": { namespace: "Airports.LondonStansted", name: "London Stansted Airport", city: "London", country: "United Kingdom", code: "STN" },
  "sabadell": { namespace: "Airports.Sabadell", name: "Sabadell Airport", city: "Barcelona", country: "Spain", code: "QSA" },
  "orly": { namespace: "Airports.Orly", name: "Paris-Orly Airport", city: "Paris", country: "France", code: "ORY" },
  "malpensa": { namespace: "Airports.Malpensa", name: "Milan Malpensa Airport", city: "Milan", country: "Italy", code: "MXP" },
  "luton": { namespace: "Airports.Luton", name: "London Luton Airport", city: "London", country: "United Kingdom", code: "LTN" },
  "london-city": { namespace: "Airports.LondonCity", name: "London City Airport", city: "London", country: "United Kingdom", code: "LCY" },
  "linate": { namespace: "Airports.Linate", name: "Milan Linate Airport", city: "Milan", country: "Italy", code: "LIN" },
  "le-bourget": { namespace: "Airports.LeBourget", name: "Paris-Le Bourget Airport", city: "Paris", country: "France", code: "LBG" },
  "heathrow": { namespace: "Airports.Heathrow", name: "London Heathrow Airport", city: "London", country: "United Kingdom", code: "LHR" },
  "gatwick": { namespace: "Airports.Gatwick", name: "London Gatwick Airport", city: "London", country: "United Kingdom", code: "LGW" },
  "fiumicino": { namespace: "Airports.Fiumicino", name: "Rome Fiumicino Airport", city: "Rome", country: "Italy", code: "FCO" },
  "el-prat": { namespace: "Airports.ElPrat", name: "Barcelona-El Prat Airport", city: "Barcelona", country: "Spain", code: "BCN" },
  "ciampino": { namespace: "Airports.Ciampino", name: "Rome Ciampino Airport", city: "Rome", country: "Italy", code: "CIA" },
  "charles-de-gaulle": { namespace: "Airports.CharlesDeGaulle", name: "Paris-Charles de Gaulle Airport", city: "Paris", country: "France", code: "CDG" },
  "bergamo": { namespace: "Airports.Bergamo", name: "Bergamo Orio al Serio Airport", city: "Milan", country: "Italy", code: "BGY" },
};

export async function airportJsonLd(slug) {
  const airport = AIRPORTS[slug];
  const locale = await getLocale();
  const t = await getTranslations(airport.namespace);
  const path = `/${locale}/airports/${slug}`;
  const serviceId = `${url(path)}#service`;
  const name = t("metadata.title");
  const description = t("metadata.description");
  const airportPlace = {
    "@type": "Airport",
    name: airport.name,
    iataCode: airport.code,
    containedInPlace: { "@type": "Country", name: airport.country },
  };
  return graph(
    webPageNode({ path, name, description, mainEntity: serviceId }),
    breadcrumbNode(path, [
      { name: "Airport Transfer", path: `/${locale}/services/airport-transfer` },
      { name: t("metadata.breadcrumb"), path },
    ]),
    serviceNode({
      path, slug: "airport-transfer", id: serviceId, name, description,
      areaServed: [
        airportPlace,
        { "@type": "City", name: airport.city, containedInPlace: { "@type": "Country", name: airport.country } },
      ],
    }),
  );
}
