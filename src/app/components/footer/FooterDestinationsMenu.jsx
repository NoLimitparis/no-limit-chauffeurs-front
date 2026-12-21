import styles from "@/app/styles/footer/footer-menu.module.css";
import { getTranslations } from "next-intl/server";
import { montserrat400_700 as montserrat } from "@/app/fonts";
import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/nvavigation";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

export default async function FooterDestinationsMenu() {
  const t = await getTranslations("Home.Footer.Menu");
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/countries?locale=${strapiLocale(locale)}&populate=*`,
    { next: { revalidate: 3600 } },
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
