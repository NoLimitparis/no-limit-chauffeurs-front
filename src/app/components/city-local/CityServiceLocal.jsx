import styles from "./city-local.module.css";
import { montserrat400_700 as montserrat, notoSerifDisplay400 as noto } from "@/app/fonts";
import { getTranslations } from "next-intl/server";

// Service × city pages: one paragraph written from the city's own Strapi fields,
// so each service page of each city says something specific to that city.
// service: airport_transfer | hourly_chauffeur | private_chauffeur | luxury_vtc | wedding_chauffeur.
// Each sentence needs its fields; a city without them shows nothing.
const NEEDS = {
  airport_transfer: ["aeroport_principal", "temps_aeroport"],
  hourly_chauffeur: ["quartiers_cles"],
  private_chauffeur: ["hotels_cles", "quartiers_cles"],
  luxury_vtc: ["quartiers_cles", "aeroport_principal", "temps_aeroport"],
  wedding_chauffeur: ["saison_forte", "hotels_cles"],
};

export default async function CityServiceLocal({ city, service }) {
  const needs = NEEDS[service];
  if (!needs || !needs.every((field) => city?.[field])) return null;
  const t = await getTranslations("CityLocal");
  const values = {
    strong: (chunks) => <strong>{chunks}</strong>,
    cityName: city.nom_ville,
    mainAirport: city.aeroport_principal,
    airportTime: city.temps_aeroport,
    keyDistricts: city.quartiers_cles,
    keyHotels: city.hotels_cles,
    highSeason: city.saison_forte,
  };

  return (
    <section className={styles.serviceLocal}>
      <h2 className={noto.className}>
        <i>{t("service_title", { cityName: city.nom_ville })}</i>
      </h2>
      <span className={styles.separator} />
      <div className={montserrat.className}>
        <p>{t.rich(`service.${service}`, values)}</p>
        {city.conseil_local && (
          <p className={styles.tip}>
            <strong>{t("tip_title")}</strong> {city.conseil_local}
          </p>
        )}
      </div>
    </section>
  );
}
