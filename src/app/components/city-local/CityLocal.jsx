import styles from "./city-local.module.css";
import { montserrat400_700 as montserrat, notoSerifDisplay400 as noto } from "@/app/fonts";
import { getTranslations } from "next-intl/server";
import { cityRoutes, cityFaq, cityParagraphs, hasCityLocal } from "@/app/lib/city-local/fields";

// City page: what is specific to this city, from the optional Strapi fields
// (texte_ville, aeroport_principal, temps_aeroport, quartiers_cles, hotels_cles,
// saison_forte, conseil_local, trajets_populaires, faq_ville).
// Shows nothing for a city whose fields are still empty.
export default async function CityLocal({ city }) {
  if (!hasCityLocal(city)) return null;
  const t = await getTranslations("CityLocal");
  const strong = (chunks) => <strong>{chunks}</strong>;
  const cityName = city.nom_ville;
  const routes = cityRoutes(city);
  const faq = cityFaq(city);

  return (
    <section className={styles.local}>
      <h2 className={noto.className}>
        <i>{t("title", { cityName })}</i>
      </h2>
      <span className={styles.separator} />

      <div className={`${styles.text} ${montserrat.className}`}>
        {cityParagraphs(city.texte_ville).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {city.aeroport_principal && city.temps_aeroport && (
          <p>{t.rich("airport", { strong, cityName, mainAirport: city.aeroport_principal, airportTime: city.temps_aeroport })}</p>
        )}
        {city.quartiers_cles && (
          <p>{t.rich("districts", { strong, cityName, keyDistricts: city.quartiers_cles })}</p>
        )}
        {city.hotels_cles && (
          <p>{t.rich("hotels", { strong, keyHotels: city.hotels_cles })}</p>
        )}
        {city.saison_forte && (
          <p>{t.rich("season", { strong, highSeason: city.saison_forte })}</p>
        )}
        {city.conseil_local && (
          <p className={styles.tip}>
            <strong>{t("tip_title")}</strong> {city.conseil_local}
          </p>
        )}
      </div>

      {(routes.length > 0 || faq.length > 0) && (
        <div className={styles.columns}>
          {routes.length > 0 && (
            <div className={styles.routes}>
              <h3 className={noto.className}>{t("routes_title", { cityName })}</h3>
              <ul className={montserrat.className}>
                {routes.map((r) => (
                  <li key={r.trajet}>
                    <span>{r.trajet}</span>
                    <span className={styles.time}>{r.duree}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {faq.length > 0 && (
            <div className={styles.faq}>
              <h3 className={noto.className}>{t("faq_title", { cityName })}</h3>
              {faq.map((item) => (
                <div key={item.question} className={montserrat.className}>
                  <h4>{item.question}</h4>
                  <p>{item.answer}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
