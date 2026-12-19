"use client";

import styles from "@/app/styles/pricing/pricing-explorer.module.css";
import { useLocale, useTranslations } from "next-intl";
import { label, euroFor } from "@/app/lib/i18n/label";
import { Link } from "@/i18n/nvavigation";
import { montserrat300_400_500 as montserrat, notoSerifDisplay400_700 as noto } from "@/app/fonts";
import { COUNTRIES, VEHICLES, minimumHours } from "@/app/lib/pricing/rates";
import { usePricingCity } from "@/app/contexts/PricingCityContext";

export default function PricingExplorer() {
  const t = useTranslations("PricingPage");
  const td = useTranslations("PricingData");
  const euro = euroFor(useLocale());
  // The selected city is shared with the hero, which shows its photo.
  const { country, city, pickCountry, pickCity } = usePricingCity();

  return (
    <section className={`${styles.explorer} ${montserrat.className}`}>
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
              {label(td, "names", c.name)}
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
              onClick={() => pickCity(c.name)}
            >
              {label(td, "names", c.name)}
            </button>
          ))}
        </div>

        <div className={styles.cityHeader}>
          <h2 className={noto.className}>{label(td, "names", city.name)}</h2>
          <p>
            {t("reference_transfer", { route: label(td, "routes", city.route) })} ·{" "}
            {t("vat_included", { rate: label(td, "vat", country.vat) })}
          </p>
        </div>

        <div className={styles.cards}>
          {VEHICLES.map((vehicle, i) => {
            const price = city.prices[i];
            return (
              <article key={vehicle.id} className={styles.card}>
                <div>
                  <h3 className={noto.className}>{label(td, "names", vehicle.name)}</h3>
                  <p className={styles.details}>{label(td, "details", vehicle.details)}</p>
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
          <p className={styles.countryNote}><strong>{t("events_on_request")}</strong> {label(td, "events", city.events)}</p>
        )}

        {city.season && (
          <p className={styles.season}>
            <strong>{t("high_season")}</strong> {label(td, "season", city.season)}
          </p>
        )}
      </div>
    </section>
  );
}
