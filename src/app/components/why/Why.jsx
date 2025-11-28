import styles from "@/app/styles/why/why.module.css";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";
import { Tinos, Montserrat } from "next/font/google";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export default async function Why({ variant }) {
  const t = await getTranslations("Home.Why");

  return (
    <section className={styles.whyContainer}>
      <h2 className={tinos.className}>
        <i>{t("title")}</i>
      </h2>
      <div className={styles.separator}></div>
      <div className={styles.whyContent}>
        <div className={styles.paragraphContainer}>
          <div className={styles.paragraphButton}>
            <p
              className={montserrat.className}
              dangerouslySetInnerHTML={{ __html: t.raw("paragraph") }}
            />
            <div className={`${styles.buttonContact} ${montserrat.className}`}>
              <div className={styles.overlay}></div>
              <Link href={"/contact"}>{t("button_text")}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
