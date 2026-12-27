"use client";

import { useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import base from "./hourly-calculator.module.css";
import styles from "./trip-calculator.module.css";
import { montserrat300_400_500 as montserrat, notoSerifDisplay400_700 as noto } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";
import { isRtl } from "@/i18n/routing";
import { VEHICLES } from "@/app/lib/pricing/rates";
import { TRIP_KILOMETRE_RATES, tripQuotes, saveTrip } from "@/app/lib/pricing/trip";
import { label, euroFor, euroCentsFor } from "@/app/lib/i18n/label";
import PlaceInput from "./PlaceInput";

// "Calculate the price of your trip" block of the luxury VTC and private chauffeur pages:
// departure + arrival in France → price of each vehicle, then the contact form filled in.
export default function TripCalculator() {
  const t = useTranslations("TripCalculator");
  const th = useTranslations("HourlyCalculator");
  const td = useTranslations("PricingData");
  const tp = useTranslations("PricingPage");
  const locale = useLocale();
  const euro = euroFor(locale);
  const euroCents = euroCentsFor(locale);

  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const [km, setKm] = useState(null);
  const [status, setStatus] = useState("idle"); // idle, loading, error
  const [vehicleId, setVehicleId] = useState(VEHICLES[0].id);
  const request = useRef(0);

  const measure = async (start, end) => {
    const current = ++request.current;
    setKm(null);
    setStatus("idle");
    if (!start || !end) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/trip/distance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from: start, to: end }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      if (current !== request.current) return;
      setKm(data.km);
      setStatus("idle");
    } catch {
      if (current === request.current) setStatus("error");
    }
  };

  const chooseFrom = (place) => {
    setFrom(place);
    measure(place, to);
  };
  const chooseTo = (place) => {
    setTo(place);
    measure(from, place);
  };

  const quote = tripQuotes(from, to, km);
  // Before the trip is known: every vehicle with its rate per kilometre; after: its price.
  const vehicles = quote?.vehicles ?? VEHICLES;
  const vehicle = vehicles.find((v) => v.id === vehicleId) ?? vehicles[0];
  const vehicleName = label(td, "names", vehicle.name);

  return (
    <section className={`${base.calculator} ${montserrat.className}`} aria-labelledby="trip-calculator-title">
      <h2 id="trip-calculator-title" className={noto.className}>{t("title")}</h2>
      <p className={base.lead}>{t("lead")}</p>

      <div className={base.panel}>
        <div className={base.controls}>
          <fieldset className={base.step}>
            <legend>{t("step_trip")}</legend>
            <div className={styles.places}>
              <PlaceInput
                label={t("from")}
                placeholder={t("placeholder")}
                emptyText={t("no_place")}
                onPlace={chooseFrom}
                onError={() => setStatus("error")}
              />
              <PlaceInput
                label={t("to")}
                placeholder={t("placeholder")}
                emptyText={t("no_place")}
                onPlace={chooseTo}
                onError={() => setStatus("error")}
              />
            </div>
          </fieldset>

          <fieldset className={base.step}>
            <legend>{t("step_vehicle")}</legend>
            <div className={base.vehicles} role="radiogroup">
              {vehicles.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={v.id === vehicle.id}
                  className={`${base.vehicle} ${v.id === vehicle.id ? base.selected : ""}`}
                  onClick={() => setVehicleId(v.id)}
                >
                  <span className={base.vehicleName}>{label(td, "names", v.name)}</span>
                  <span className={base.vehicleRate}>
                    {quote
                      ? euro(v.price)
                      : t("per_km", {
                          rate: euroCents(TRIP_KILOMETRE_RATES[VEHICLES.findIndex(({ id }) => id === v.id)]),
                        })}
                  </span>
                </button>
              ))}
            </div>
            <p className={base.details}>{label(td, "details", vehicle.details)}</p>
          </fieldset>
        </div>

        <div className={base.result} aria-live="polite">
          <span className={base.resultLabel}>{th("total_label")}</span>
          {quote ? (
            <>
              <strong className={`${base.price} ${noto.className}`}>{euro(vehicle.price)}</strong>
              <span className={base.summary}>{t("summary", { vehicle: vehicleName })}</span>
              <span className={styles.trip}>{from.label} {isRtl(locale) ? "←" : "→"} {to.label}</span>
              <ul className={base.facts}>
                <li>{t("distance", { km: quote.km })}</li>
                {vehicle.isMinimum && <li>{t("minimum")}</li>}
                <li>{th("vat", { rate: label(td, "vat", quote.vat) })}</li>
                <li>{t("included")}</li>
                <li className={styles.extras}>{t("extras")}</li>
                {quote.seasons.map((season) => (
                  <li key={season}>
                    {tp("high_season")} {label(td, "season", season)}
                  </li>
                ))}
              </ul>
              <Link
                className={base.cta}
                href={{ pathname: "/contact", query: { service: "trip" } }}
                onClick={() => saveTrip({ from, to, km, vehicle: vehicle.id })}
              >
                {th("cta")}
              </Link>
            </>
          ) : (
            <>
              <p className={styles.waiting}>
                {status === "loading" ? t("loading") : status === "error" ? t("error") : t("waiting")}
              </p>
              {status === "error" && (
                <Link className={base.cta} href="/contact">{t("quote_cta")}</Link>
              )}
            </>
          )}
        </div>
      </div>

      <p className={base.notes}>{t("notes")}</p>
      <p className={styles.hourly}>
        {t("hourly_question")} <Link href="/services/hourly-chauffeur">{t("hourly_link")}</Link>
      </p>
    </section>
  );
}
