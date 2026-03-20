import styles from "@/app/styles/about/aboutus.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "400"],
  preload: false,
});

export default async function AboutUs({ variant, finalData }) {
  const t = await getTranslations("Home.AboutUs");

  let paragraph;

  if (variant === "country") {
    paragraph = t.rich("paragraph_country", {
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      country: finalData.nom_pays,
      countryAdjective: finalData.adjectif_pays,
    });
  } else if (variant === "city") {
    paragraph = t.rich("paragraph_city", {
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      cityName: finalData.nom_ville,
      citySlogan: finalData.slogan_ville,
      cityAdjective: finalData.adjectif_ville,
      localEvent: finalData.evenement_local,
      cityAmbiance: finalData.ambiance_ville,
      iconicPlace: finalData.lieu_emblematique,
    });
  } else {
    paragraph = t.rich("paragraph", {
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    });
  }

  const title = t.rich("title", {
    br: () => <br />,
  });

  return (
    <section className={styles.aboutUs}>
      <div className={styles.aboutUsContainer}>
        <h2 className={noto.className}>
          <i>{title}</i>
        </h2>

        <span className={styles.separator}></span>

        <p className={`${styles.paragraphAboutUs} ${montserrat.className}`}>
          {paragraph}
        </p>
      </div>
    </section>
  );
}
