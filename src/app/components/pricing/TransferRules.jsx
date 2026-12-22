import { getLocale, getTranslations } from "next-intl/server";
import styles from "./transfer-rules.module.css";
import { montserrat300_400_500 as montserrat, notoSerifDisplay400_700 as noto } from "@/app/fonts";
import { VEHICLES, WAITING_RATES } from "@/app/lib/pricing/rates";
import { transferConditions } from "@/app/lib/pricing/transfer";
import { label, euroFor } from "@/app/lib/i18n/label";

// Rules of every airport transfer, in plain words (Yann, 22/12/2026): what is included, waiting
// rates, airport incidents and no-show. Same rules in every country; keep them in line with
// article 6 of the terms of sale. The 60 minutes start at the actual landing.
export default async function TransferRules() {
  const t = await getTranslations("TransferRules");
  const th = await getTranslations("HourlyCalculator");
  const td = await getTranslations("PricingData");
  const locale = await getLocale();
  const euro = euroFor(locale);
  const rates = [...new Set(WAITING_RATES)].map((rate) => ({
    rate,
    names: VEHICLES.filter((_, i) => WAITING_RATES[i] === rate).map((v) => label(td, "names", v.name)),
  }));

  return (
    <section className={`${styles.rules} ${montserrat.className}`} aria-labelledby="transfer-rules-title">
      <h2 id="transfer-rules-title" className={noto.className}>{t("title")}</h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <h3>{t("included")}</h3>
          <ul>
            {["early", "tracking", "whatsapp", "welcome", "parking", "waiting"].map((key) => (
              <li key={key}>{t(key)}</li>
            ))}
          </ul>
        </div>
        <div className={styles.card}>
          <h3>{t("extra")}</h3>
          <dl>
            {rates.map(({ rate, names }) => (
              <div key={rate}>
                <dt>{names.join(", ")}</dt>
                <dd>{th("per_hour", { rate: euro(rate) })}</dd>
              </div>
            ))}
          </dl>
          <p>{t("full_hour")}</p>
          <p>{t("each_hour")}</p>
          <p>{t("extra_parking")}</p>
          <p>{t("surcharge")}</p>
        </div>
        <div className={styles.card}>
          <h3>{t("liability_title")}</h3>
          <p>{t("liability")}</p>
        </div>
        <div className={styles.card}>
          <h3>{t("no_show_title")}</h3>
          <p>{t("no_show")}</p>
        </div>
      </div>
      <a className={styles.download} href={transferConditions(locale)} download>
        {t("download")}
      </a>
    </section>
  );
}
