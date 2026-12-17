import styles from "./tour-pricing.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import { tourPrices, TOURS_RATES_PDF } from "@/app/lib/pricing/tours";
import { EXTRA_KILOMETRE_RATES, formatEuro } from "@/app/lib/pricing/rates";

const noto = Noto_Serif_Display({ subsets: ["latin"], weight: ["400", "700"], preload: false });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500"], preload: false });

// Price block for one tour page (slug), or the downloads only (no slug) on the tours overview.
export default function TourPricing({ slug }) {
  const tour = slug ? tourPrices(slug) : null;

  return (
    <section className={`${styles.pricing} ${montserrat.className}`} aria-labelledby="tour-pricing-title">
      <h2 id="tour-pricing-title" className={noto.className}>
        {tour ? "Tour prices" : "Private tour rates"}
      </h2>

      {tour && (
        <>
          <p className={styles.lead}>
            From <strong>{formatEuro(tour.prices[0].price)}</strong> in E-Class, per vehicle, VAT included
            <br />
            Departure and return: {tour.departure} · about {tour.km} km round trip · about {tour.hours} hours
          </p>
          <div className={styles.grid}>
            {tour.prices.map(({ vehicle, price }) => (
              <div key={vehicle.id} className={styles.card}>
                <span>{vehicle.name}</span>
                <strong>{formatEuro(price)}</strong>
              </div>
            ))}
          </div>
          <p className={styles.notes}>
            {tour.fixed ? (
              <>
                All-inclusive price per vehicle, not per person: your private chauffeur for about {tour.hours} hours,
                fuel, motorway tolls and the {tour.km} km of the itinerary. If the day runs longer or further, extra
                time is charged at the hourly rate and extra kilometres at{" "}
                {EXTRA_KILOMETRE_RATES.map((r) => `€${r.toFixed(2)}`).join(" / ")} per km (E-Class / V-Class /
                S-Class / Range Rover / Maybach). Parking, the chauffeur&apos;s meal, entries and tastings are not
                included.
              </>
            ) : (
              <>
                Prices are per vehicle, not per person. They include your private chauffeur for the day and{" "}
                {tour.included} km ({tour.hours} hours × 20 km included per hour)
                {tour.extraKm > 0 ? `, plus the ${tour.extraKm} extra km of the itinerary shown` : ""}. If the day
                runs longer or further, extra time is charged at the hourly rate and extra kilometres at{" "}
                {EXTRA_KILOMETRE_RATES.map((r) => `€${r.toFixed(2)}`).join(" / ")} per km (E-Class / V-Class /
                S-Class / Range Rover / Maybach). Tolls, parking, the chauffeur&apos;s meal, entries and tastings
                are not included.
              </>
            )}
          </p>
        </>
      )}

      {!tour && (
        <p className={styles.lead}>
          Starting prices for every D-Day and wine tour, per vehicle and VAT included. Tours from Paris are
          all-inclusive, tolls included; regional tours include 20 km per hour.
        </p>
      )}

      <div className={styles.downloads}>
        <a className={styles.download} href={TOURS_RATES_PDF.en} download>
          Download all tour rates (PDF, English)
        </a>
        <a className={styles.download} href={TOURS_RATES_PDF.fr} download>
          Download all tour rates (PDF, French)
        </a>
      </div>
    </section>
  );
}
