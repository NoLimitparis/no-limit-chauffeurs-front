import styles from "@/app/styles/pricing/pricing-quote.module.css";
import { getLocale, getTranslations } from "next-intl/server";
import { rateCardDownloads } from "@/app/lib/pricing/rate-cards";
import { notoSerifDisplay700Italic as noto, montserrat300_500 as montserrat } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";

export default async function PricingQuote() {
  const t = await getTranslations("PricingPage");
  const locale = await getLocale();

  return (
    <section className={`${styles.quote} ${montserrat.className}`}>
      <h2 className={noto.className}>{t("quote_title")}</h2>
      <p>{t("quote_text")}</p>
      <Link href={"/contact"} className={styles.button}>
        {t("quote_button")}
      </Link>
      <div className={styles.downloads}>
        <h3>{t("downloads_title")}</h3>
        <div className={styles.downloadButtons}>
          {rateCardDownloads(locale).map(([key, , href]) => (
            <a key={href} className={styles.download} href={href} download>
              {t(key)}
            </a>
          ))}
        </div>
      </div>
      <p className={styles.notes}>{t("notes")}</p>
      <p className={styles.notes}>{t("waiting_notes")}</p>
    </section>
  );
}
