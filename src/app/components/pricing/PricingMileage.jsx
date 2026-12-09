import styles from "@/app/styles/pricing/pricing-explorer.module.css";
import { getTranslations } from "next-intl/server";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import { VEHICLES, EXTRA_KILOMETRE_RATES, INCLUDED_KM_PER_HOUR } from "@/app/lib/pricing/rates";

const noto = Noto_Serif_Display({ subsets: ["latin"], weight: ["400", "700"], preload: false });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500"], preload: false });

export default async function PricingMileage() {
  const t = await getTranslations("PricingPage.mileage");
  return (
    <section className={`${styles.explorer} ${montserrat.className}`}>
      <div className={styles.inner}>
        <div className={styles.mileage}>
          <h2 className={noto.className}>{t("title")}</h2>
          <table className={styles.mileageTable}>
            <thead>
              <tr>
                <th scope="col">{t("vehicle")}</th>
                <th scope="col">{t("included")}</th>
                <th scope="col">{t("extra")}</th>
              </tr>
            </thead>
            <tbody>
              {VEHICLES.map((vehicle, i) => (
                <tr key={vehicle.id}>
                  <th scope="row">{vehicle.name}</th>
                  <td>{t("per_hour", { km: INCLUDED_KM_PER_HOUR })}</td>
                  <td>€{EXTRA_KILOMETRE_RATES[i].toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.countryNote}>{t("notes")}</p>
        </div>
      </div>
    </section>
  );
}
