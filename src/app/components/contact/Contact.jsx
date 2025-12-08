import styles from "@/app/styles/contact/contact.module.css";
import { Tinos, Montserrat } from "next/font/google";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/nvavigation";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export default async function Contact() {
  const t = await getTranslations("Home.Contact");

  return (
    <section className={styles.contactContainer}>
      <div className={styles.contact}>
        <h2 className={tinos.className}>
          <i>{t("title")}</i>
        </h2>
        <div className={styles.separator}></div>
        <p className={montserrat.className}>{t("description")}</p>
        <div className={`${styles.ctaButton} ${montserrat.className}`}>
          <div className={styles.overlayButton}></div>
          <Link href={"/contact"}>{t("button_cta")}</Link>
        </div>
      </div>
    </section>
  );
}
