import styles from "@/app/styles/footer/footer-menu.module.css";
import { getTranslations } from "next-intl/server";
import { Montserrat } from "next/font/google";
import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/nvavigation";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

export default async function FooterDestinationsMenu() {
  const t = await getTranslations("Home.Footer.Menu");
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/countries?locale=${locale}&populate=*`,
  );
  const data = await res.json();

  const countries = data.data;

  return (
    <ul className={`${styles.menu} ${montserrat.className}`}>
      <li>
        <strong>{t("title_destinations")}</strong>
      </li>

      {countries &&
        countries.map((country) => {
          return (
            <li key={country.id}>
              <Link href={`/${country.slug}`}>{country.nom_pays}</Link>
            </li>
          );
        })}
    </ul>
  );
}
