"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import styles from "./hourly-calculator.module.css";
import { montserrat300_400_500 as montserrat, notoSerifDisplay400_700 as noto } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";
import { TRANSFER_AIRPORTS, transferCard, transferQuote, transferRoute, transferVehicles } from "@/app/lib/pricing/transfer";
import { label, euroFor } from "@/app/lib/i18n/label";

// "Calculate your price" block of an airport page (slug listed in TRANSFER_AIRPORTS): the transfer
// price of every vehicle at a glance. Same design and same booking link as HourlyCalculator.
// With several airports (general airport transfer page), the client chooses one in step 2.
export default function TransferCalculator({ airports }) {
  const t = useTranslations("TransferCalculator");
  const tr = useTranslations("TransferRules");
  const th = useTranslations("HourlyCalculator");
  const td = useTranslations("PricingData");
  const tp = useTranslations("PricingPage");
  const locale = useLocale();
  const euro = euroFor(locale);
  const [slug, setSlug] = useState(airports[0]);
  const vehicles = transferVehicles(slug);

  const [vehicleId, setVehicleId] = useState(vehicles[0]?.id);
  const [direction, setDirection] = useState("from");
  if (!vehicles.length) return null;

  const quote = transferQuote(slug, vehicleId, direction);
  const { vehicle } = quote;
  const { id, name, city: cityName } = TRANSFER_AIRPORTS[slug];
  const airport = label(td, "names", name);
  const city = label(td, "names", cityName);
  const waitingRate = th("per_hour", { rate: euro(vehicle.waitingRate) });

  return (
    <section className={`${styles.calculator} ${montserrat.className}`} aria-labelledby="transfer-calculator-title">
      <h2 id="transfer-calculator-title" className={noto.className}>{th("title")}</h2>
      <p className={styles.lead}>{t("lead", { airport, city, id })}</p>

      <div className={styles.panel}>
        <div className={styles.controls}>
          <fieldset className={styles.step}>
            <legend>{th("step_vehicle")}</legend>
            <div className={styles.vehicles} role="radiogroup">
              {vehicles.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={v.id === vehicleId}
                  className={`${styles.vehicle} ${v.id === vehicleId ? styles.selected : ""}`}
                  onClick={() => setVehicleId(v.id)}
                >
                  <span className={styles.vehicleName}>{label(td, "names", v.name)}</span>
                  <span className={styles.vehicleRate}>{euro(v.price)}</span>
                </button>
              ))}
            </div>
            <p className={styles.details}>{label(td, "details", vehicle.details)}</p>
          </fieldset>

          <fieldset className={styles.step}>
            <legend>{t("step_direction")}</legend>
            {airports.length > 1 && (
              <div className={`${styles.vehicles} ${styles.airports}`} role="radiogroup">
                {airports.map((a) => (
                  <button
                    key={a}
                    type="button"
                    role="radio"
                    aria-checked={a === slug}
                    className={`${styles.vehicle} ${a === slug ? styles.selected : ""}`}
                    onClick={() => setSlug(a)}
                  >
                    <span className={styles.vehicleName}>{label(td, "names", TRANSFER_AIRPORTS[a].name)}</span>
                  </button>
                ))}
              </div>
            )}
            <div className={`${styles.vehicles} ${styles.directions}`} role="radiogroup">
              {["from", "to"].map((d) => (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={d === direction}
                  className={`${styles.vehicle} ${d === direction ? styles.selected : ""}`}
                  onClick={() => setDirection(d)}
                >
                  <span className={styles.vehicleName}>{t(`${d}_airport`)}</span>
                  <span className={styles.vehicleRate}>{transferRoute(d, airport, city)}</span>
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className={styles.result} aria-live="polite">
          <span className={styles.resultLabel}>{th("total_label")}</span>
          <strong className={`${styles.price} ${noto.className}`}>{euro(quote.price)}</strong>
          <span className={styles.summary}>
            {t("summary", {
              vehicle: label(td, "names", vehicle.name),
              route: transferRoute(direction, airport, city),
            })}
          </span>
          <ul className={styles.facts}>
            {direction === "from" && (
              <>
                <li>{tr("early")}</li>
                <li>{tr("welcome")}</li>
                <li className={styles.strong}>{tr("parking")}</li>
                <li>{tr("waiting")}</li>
                <li className={styles.strong}>{t("extra_waiting", { rate: waitingRate })}</li>
              </>
            )}
            <li>{th("vat", { rate: label(td, "vat", quote.vat) })}</li>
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
              query: { service: "transfer", airport: slug, direction, vehicle: vehicle.id },
            }}
          >
            {th("cta")}
          </Link>
          {direction === "from" && (
            <a className={styles.download} href={transferCard(vehicle.id, locale)} download>
              {t("download", { vehicle: label(td, "names", vehicle.name) })}
            </a>
          )}
        </div>
      </div>

      {/* The full rules are in TransferRules, right below on the airport pages. */}
      <p className={styles.notes}>{tr("surcharge")}</p>
    </section>
  );
}
