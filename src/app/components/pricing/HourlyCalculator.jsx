"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import styles from "./hourly-calculator.module.css";
import { montserrat300_400_500 as montserrat, notoSerifDisplay400_700 as noto } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";
import { hourlyVehicles, hourlyQuote, MAX_HOURS } from "@/app/lib/pricing/hourly";
import { label, euroFor, euroCentsFor } from "@/app/lib/i18n/label";

// "Calculate your price" block for the hourly chauffeur page of one city (English name
// of the city in rates.js, e.g. "Paris"). Prices come from the price grid only.
export default function HourlyCalculator({ cityName, defaultHours = 4 }) {
  const t = useTranslations("HourlyCalculator");
  const td = useTranslations("PricingData");
  const tp = useTranslations("PricingPage");
  const locale = useLocale();
  const euro = euroFor(locale);
  const euroCents = euroCentsFor(locale);
  const vehicles = hourlyVehicles(cityName);

  const [vehicleId, setVehicleId] = useState(vehicles[0]?.id);
  const [hours, setHours] = useState(defaultHours);
  if (!vehicles.length) return null;

  const quote = hourlyQuote(cityName, vehicleId, hours);
  const { vehicle } = quote;
  const city = label(td, "names", cityName);
  const vehicleName = label(td, "names", vehicle.name);

  // Choosing a vehicle with a higher minimum raises the hours to that minimum.
  const chooseVehicle = (id) => {
    setVehicleId(id);
    const next = vehicles.find((v) => v.id === id);
    setHours((h) => Math.max(h, next.min));
  };
  const change = (delta) => setHours(Math.min(MAX_HOURS, Math.max(vehicle.min, quote.hours + delta)));

  return (
    <section className={`${styles.calculator} ${montserrat.className}`} aria-labelledby="hourly-calculator-title">
      <h2 id="hourly-calculator-title" className={noto.className}>{t("title")}</h2>
      <p className={styles.lead}>{t("lead", { city })}</p>

      <div className={styles.panel}>
        <div className={styles.controls}>
          <fieldset className={styles.step}>
            <legend>{t("step_vehicle")}</legend>
            <div className={styles.vehicles} role="radiogroup">
              {vehicles.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={v.id === vehicleId}
                  className={`${styles.vehicle} ${v.id === vehicleId ? styles.selected : ""}`}
                  onClick={() => chooseVehicle(v.id)}
                >
                  <span className={styles.vehicleName}>{label(td, "names", v.name)}</span>
                  <span className={styles.vehicleRate}>{t("per_hour", { rate: euro(v.rate) })}</span>
                </button>
              ))}
            </div>
            <p className={styles.details}>{label(td, "details", vehicle.details)}</p>
          </fieldset>

          <fieldset className={styles.step}>
            <legend>{t("step_hours")}</legend>
            <div className={styles.stepper}>
              <button
                type="button"
                onClick={() => change(-1)}
                disabled={quote.hours <= vehicle.min}
                aria-label={t("less")}
              >
                −
              </button>
              <output aria-live="polite" className={noto.className}>{t("hours", { hours: quote.hours })}</output>
              <button
                type="button"
                onClick={() => change(1)}
                disabled={quote.hours >= MAX_HOURS}
                aria-label={t("more")}
              >
                +
              </button>
            </div>
            <input
              type="range"
              className={styles.range}
              min={vehicle.min}
              max={MAX_HOURS}
              step={1}
              value={quote.hours}
              onChange={(e) => setHours(Number(e.target.value))}
              aria-label={t("step_hours")}
            />
            <p className={styles.details}>{t("minimum", { hours: vehicle.min })}</p>
          </fieldset>
        </div>

        <div className={styles.result} aria-live="polite">
          <span className={styles.resultLabel}>{t("total_label")}</span>
          <strong className={`${styles.price} ${noto.className}`}>{euro(quote.price)}</strong>
          <span className={styles.summary}>
            {t("summary", { vehicle: vehicleName, hours: quote.hours, city })}
          </span>
          <ul className={styles.facts}>
            <li>{t("included_km", { km: quote.includedKm })}</li>
            <li>{t("extra_km", { rate: euroCents(vehicle.extraKmRate) })}</li>
            <li>{t("vat", { rate: label(td, "vat", quote.vat) })}</li>
            {quote.season && (
              <li>
                {tp("high_season")} {label(td, "season", quote.season)}
              </li>
            )}
          </ul>
          <Link
            className={styles.cta}
            href={{
              pathname: "/contact",
              query: { service: "hourly", city: cityName, vehicle: vehicle.id, hours: quote.hours },
            }}
          >
            {t("cta")}
          </Link>
        </div>
      </div>

      <p className={styles.notes}>{t("notes")}</p>
    </section>
  );
}
