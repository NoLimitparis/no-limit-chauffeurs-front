import { Link } from "@/i18n/nvavigation";
import { montserrat400_700 as montserrat } from "@/app/fonts";
import styles from "@/app/styles/footer/footer-menu.module.css";
import { getTranslations } from "next-intl/server";

export default async function FooterServicesMenu() {
  const t = await getTranslations("Home.Footer.Menu");

  return (
    <ul className={`${styles.menu} ${montserrat.className}`}>
      <li>
        <strong>{t("title_services")}</strong>
      </li>
      <li>
        <Link href={"/services/airport-transfer"}>
          {t("li_airport_transfer")}
        </Link>
      </li>
      <li>
        <Link href={"/services/hourly-chauffeur"}>
          {t("li_hourly_chauffeur")}
        </Link>
      </li>
      <li>
        <Link href={"/services/private-chauffeur"}>
          {t("li_private_chauffeur")}
        </Link>
      </li>
      <li>
        <Link href={"/services/luxury-vtc"}>{t("li_luxury_vtc")}</Link>
      </li>
      <li>
        <Link href={"/services/wedding-chauffeur"}>
          {t("li_wedding_chauffeur")}
        </Link>
      </li>
    </ul>
  );
}
