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

export default async function AboutUs({ variant, finalData }) {
  const t = await getTranslations("Home.AboutUs");

  let paragraph = t.raw(
    variant === "country"
      ? "paragraph_country"
      : variant === "city"
      ? "paragraph_city"
      : "paragraph"
  );

  if (variant === "country") {
    paragraph = paragraph
      .replaceAll("{country}", finalData.nom_pays)
      .replaceAll("{countryAdjective}", finalData.adjectif_pays);
  }

  if (variant === "city") {
    paragraph = paragraph
      .replaceAll("{cityName}", finalData.nom_ville)
      .replaceAll("{citySlogan}", finalData.slogan_ville)
      .replaceAll("{cityAdjective}", finalData.adjectif_ville)
      .replaceAll("{localEvent}", finalData.evenement_local)
      .replaceAll("{cityAmbiance}", finalData.ambiance_ville);
  }
  return (
    <section className={styles.aboutUs}>
      <div className={styles.aboutUsContainer}>
        <h2 className={tinos.className}>
          <i dangerouslySetInnerHTML={{ __html: t("title") }} />
        </h2>

        <span className={styles.separator}></span>

        <p
          className={`${styles.paragraphAboutUs} ${montserrat.className}`}
          dangerouslySetInnerHTML={{ __html: paragraph }}
        />
      </div>
    </section>
  );
}
