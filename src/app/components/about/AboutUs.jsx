import styles from "@/app/styles/about/aboutus.module.css";
import { Tinos, Montserrat } from "next/font/google";
import { getTranslations } from "next-intl/server";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "400"],
});

export default async function AboutUs({ variant }) {
  const t = await getTranslations("Home.AboutUs");

  return (
    <section className={styles.aboutUs}>
      <div className={styles.aboutUsContainer}>
        <h2 className={tinos.className}>
          <i dangerouslySetInnerHTML={{ __html: t("title") }} />
        </h2>
        <span className={styles.separator}></span>
        <p
          className={`${styles.paragraphAboutUs} ${montserrat.className}`}
          dangerouslySetInnerHTML={{ __html: t.raw("paragraph") }}
        />
      </div>
    </section>
  );
}
