"use client";

import styles from "@/app/styles/pricing/pricing-explorer.module.css";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/nvavigation";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import { COUNTRIES, VEHICLES, formatEuro as euro, minimumHours } from "@/app/lib/pricing/rates";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  preload: false,
});

export default function PricingExplorer({ backgrounds = {} }) {
  const t = useTranslations("PricingPage");
  const [countryId, setCountryId] = useState(COUNTRIES[0].id);
  const [cityName, setCityName] = useState(COUNTRIES[0].cities[0].name);

  const country = COUNTRIES.find((c) => c.id === countryId) ?? COUNTRIES[0];
  const city =
    country.cities.find((c) => c.name === cityName) ?? country.cities[0];

  const pickCountry = (c) => {
    setCountryId(c.id);
    setCityName(c.cities[0].name);
  };

  const background = backgrounds[city.name];

  return (
    <section
      className={`${styles.explorer} ${background ? styles.withPhoto : ""} ${montserrat.className}`}
    >
      {background && (
        <div
          key={background}
          className={styles.photo}
          style={{ backgroundImage: `url(${background})` }}
          aria-hidden="true"
        />
      )}
      <div className={styles.inner}>
        <div className={styles.countries} role="group" aria-label={t("country_label")}>
          {COUNTRIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={c.id === country.id}
              className={`${styles.countryButton} ${c.id === country.id ? styles.active : ""}`}
              onClick={() => pickCountry(c)}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className={styles.cities} role="group" aria-label={t("city_label")}>
          {country.cities.map((c) => (
            <button
              key={c.name}
              type="button"
              aria-pressed={c.name === city.name}
              className={`${styles.cityButton} ${c.name === city.name ? styles.activeCity : ""}`}
              onClick={() => setCityName(c.name)}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className={styles.cityHeader}>
          <h2 className={noto.className}>{city.name}</h2>
          <p>
            {t("reference_transfer", { route: city.route })} ·{" "}
            {t("vat_included", { rate: country.vat })}
          </p>
        </div>

        <div className={styles.cards}>
          {VEHICLES.map((vehicle, i) => {
            const price = city.prices[i];
            return (
              <article key={vehicle.id} className={styles.card}>
                <div>
                  <h3 className={noto.className}>{vehicle.name}</h3>
                  <p className={styles.details}>{vehicle.details}</p>
                </div>
                <span className={styles.rule}></span>
                {price ? (
                  <>
                    <div>
                      <p className={styles.label}>{t("airport_from")}</p>
                      <p className={`${styles.transfer} ${noto.className}`}>
                        {euro(price[0])}
                      </p>
                    </div>
                    <div>
                      <p className={styles.label}>{t("hourly_from")}</p>
                      <p className={styles.hourly}>
                        {euro(price[1])}
                        {t("per_hour")}{" "}
                        <span>{t("minimum", { hours: minimumHours(city, vehicle) })}</span>
                      </p>
                    </div>
                    <Link href={"/contact"} className={styles.book}>
                      {t("book")}
                    </Link>
                  </>
                ) : (
                  <p className={styles.unavailable}>{t("not_available")}</p>
                )}
              </article>
            );
          })}
        </div>

        <p className={styles.quoteOnly}>
          {t("sprinter_on_request")}{" "}
          <Link href="/contact">{t("book")}</Link>
        </p>

        {country.id === "united-kingdom" && (
          <p className={styles.countryNote}>{t("london_notes")}</p>
        )}

        {city.events && (
          <p className={styles.countryNote}><strong>{t("events_on_request")}</strong> {city.events}</p>
        )}

        {city.season && (
          <p className={styles.season}>
            <strong>{t("high_season")}</strong> {city.season}
          </p>
        )}
      </div>
    </section>
  );
}
