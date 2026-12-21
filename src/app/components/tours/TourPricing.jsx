import styles from "./tour-pricing.module.css";
import { useLocale, useTranslations } from "next-intl";
import { montserrat300_400_500 as montserrat, notoSerifDisplay400_700 as noto } from "@/app/fonts";
import { tourPrices, toursRatesDownloads } from "@/app/lib/pricing/tours";
import { EXTRA_KILOMETRE_RATES } from "@/app/lib/pricing/rates";
import { label, euroFor, euroCentsFor } from "@/app/lib/i18n/label";
import { Link } from "@/i18n/nvavigation";

// Price block for one tour page (slug), or the downloads only (no slug) on the tours overview.
export default function TourPricing({ slug }) {
  const t = useTranslations("TourPricing");
  const td = useTranslations("PricingData");
  const locale = useLocale();
  const euro = euroFor(locale);
  const tour = slug ? tourPrices(slug) : null;
  const kmRates = EXTRA_KILOMETRE_RATES.map(euroCentsFor(locale)).join(" / ");

  return (
    <section className={`${styles.pricing} ${montserrat.className}`} aria-labelledby="tour-pricing-title">
      <h2 id="tour-pricing-title" className={noto.className}>
        {tour ? t("title_tour") : t("title_overview")}
      </h2>

      {tour && (
        <>
          <p className={styles.lead}>
            {t.rich("lead", { price: euro(tour.prices[0].price), strong: (chunks) => <strong>{chunks}</strong> })}
            <br />
            {t("route", { departure: label(td, "departure", tour.departure), km: tour.km, hours: tour.hours })}
          </p>
          <div className={styles.grid}>
            {/* Each price opens the contact form, filled in with this tour, vehicle and price. */}
            {tour.prices.map(({ vehicle, price }) => (
              <Link
                key={vehicle.id}
                className={styles.card}
                href={{ pathname: "/contact", query: { service: "tour", tour: slug, vehicle: vehicle.id } }}
              >
                <span>{label(td, "names", vehicle.name)}</span>
                <strong>{euro(price)}</strong>
                <em className={styles.book}>{t("book")}</em>
              </Link>
            ))}
          </div>
          <p className={styles.bookHint}>{t("book_hint")}</p>
          <p className={styles.notes}>
            {tour.fixed
              ? t("fixed_notes", { hours: tour.hours, km: tour.km, rates: kmRates })
              : t("regional_notes", {
                  included: tour.included,
                  hours: tour.hours,
                  extra: tour.extraKm > 0 ? t("extra_km", { km: tour.extraKm }) : "",
                  rates: kmRates,
                })}
          </p>
        </>
      )}

      {!tour && <p className={styles.lead}>{t("overview_lead")}</p>}

      <div className={styles.downloads}>
        {toursRatesDownloads(locale).map(([lang, href]) => (
          <a key={lang} className={styles.download} href={href} download>
            {t(`dl_${lang}`)}
          </a>
        ))}
      </div>
    </section>
  );
}
