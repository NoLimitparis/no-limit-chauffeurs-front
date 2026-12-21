import { cityVariables, countryVariables } from "@/app/lib/i18n/place-variables";
import styles from "@/app/styles/about/aboutus.module.css";
import { montserrat400_700 as montserrat, notoSerifDisplay700 as noto } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";

export default async function AboutUs({ variant, finalData }) {
  const t = await getTranslations("Home.AboutUs");

  let paragraph;

  if (variant === "country") {
    paragraph = t.rich("paragraph_country", {
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      ...countryVariables(finalData),
    });
  } else if (variant === "city") {
    paragraph = t.rich("paragraph_city", {
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      ...cityVariables(finalData),
    });
  } else {
    paragraph = t.rich("paragraph", {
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
