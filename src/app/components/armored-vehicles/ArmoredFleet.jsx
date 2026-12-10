"use client";

import { useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/nvavigation";
import {
  ARMORED_FILTERS,
  ARMORED_FLEET,
  ARMORED_PERIODS,
  formatEuro,
  withVat,
} from "@/app/lib/armored-vehicles/fleet";
import styles from "@/app/styles/services-page/armored-vehicles.module.css";

export default function ArmoredFleet() {
  const [filter, setFilter] = useState("all");

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter by protection level">
        {ARMORED_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className={styles.cards}>
        {ARMORED_FLEET.filter((car) => filter === "all" || car.filter === filter).map((car) => (
          <article key={car.image} className={styles.card}>
            <div className={styles.pic}>
              <Image
                src={`/pages-services/armored-vehicles/${car.image}.webp`}
                alt={`${car.name} ${car.detail}, armored ${car.level}`}
                fill
                sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 400px"
              />
              <span className={styles.badge}>Armored {car.level}</span>
            </div>
            <div className={styles.body}>
              <h3>
                {car.name}
                <small>{car.detail}</small>
              </h3>
              <div className={styles.rates}>
                <div className={styles.lab}>Daily rate · 12 hours disposal · VAT incl.</div>
                {car.rates.map((rate, i) => (
                  <div key={ARMORED_PERIODS[i]} className={styles.rate}>
                    <span>{ARMORED_PERIODS[i]}</span>
                    <span className={styles.price}>{formatEuro(withVat(rate))}</span>
                  </div>
                ))}
              </div>
              <div className={styles.extra}>
                <div>Extra hour<b>{formatEuro(withVat(car.extraHour))}</b></div>
                <div>Included<b>200 km/day</b></div>
                <div>Extra km<b>{formatEuro(withVat(car.extraKm, 2))}</b></div>
              </div>
              <Link href="/contact" className={styles.cardBtn}>
                Book this vehicle
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
