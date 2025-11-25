import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/safety/safety.module.css";
import { Tinos, Montserrat } from "next/font/google";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default async function Safety({ variant }) {
  const t = await getTranslations("Home.Safety");

  return (
    <section className={styles.safetyContainer}>
      <div className={styles.titleParagraph}>
        <h2 className={tinos.className}>
          <i dangerouslySetInnerHTML={{ __html: t("title") }} />
        </h2>
        <div className={styles.separator}></div>
        <p
          className={montserrat.className}
          dangerouslySetInnerHTML={{ __html: t.raw("paragraph") }}
        />
      </div>
      <div className={styles.destinations}>
        <h3 className={tinos.className}>
          <i>{t("title2")}</i>
        </h3>
        <div className={styles.separator}></div>
        <p className={montserrat.className}>{t("paragraph2")}</p>
      </div>
    </section>
  );
}
