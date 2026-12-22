import styles from "@/app/styles/about/aboutus.module.css";
import { montserrat400_700 as montserrat, notoSerifDisplay700 as noto } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";

// City pages the home text can link to: <paris>Paris</paris>, <cannes>Cannes</cannes>…
const CITY_LINKS = {
  paris: "/france/city-paris",
  cannes: "/france/city-cannes",
  monaco: "/france/city-monaco",
  sainttropez: "/france/city-saint-tropez",
  bordeaux: "/france/city-bordeaux",
  courchevel: "/france/city-courchevel",
  megeve: "/france/city-megeve",
};

const cityLinks = Object.fromEntries(
  Object.entries(CITY_LINKS).map(([tag, href]) => [
    tag,
    function CityLink(chunks) {
      return <Link href={href}>{chunks}</Link>;
    },
  ]),
);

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
      ...cityLinks,
      years: new Date().getFullYear() - 2008,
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
