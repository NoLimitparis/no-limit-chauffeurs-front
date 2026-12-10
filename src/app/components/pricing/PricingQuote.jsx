import styles from "@/app/styles/pricing/pricing-quote.module.css";
import { getTranslations } from "next-intl/server";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import { Link } from "@/i18n/nvavigation";
import PricingDownloads from "./PricingDownloads";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "500"],
  preload: false,
});

export default async function PricingQuote() {
  const t = await getTranslations("PricingPage");

  return (
    <section className={`${styles.quote} ${montserrat.className}`}>
      <h2 className={noto.className}>{t("quote_title")}</h2>
      <p>{t("quote_text")}</p>
      <Link href={"/contact"} className={styles.button}>
        {t("quote_button")}
      </Link>
      <PricingDownloads variant="quote" />
      <p className={styles.notes}>{t("notes")}</p>
      <p className={styles.notes}>{t("waiting_notes")}</p>
    </section>
  );
}
