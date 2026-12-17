import { Link } from "@/i18n/nvavigation";
import { montserrat400_700 as montserrat } from "@/app/fonts";
import styles from "@/app/styles/footer/footer-menu.module.css";
import { getTranslations } from "next-intl/server";

export default async function FooterProMenu() {
  const t = await getTranslations("Home.Footer.Menu");

  return (
    <ul className={`${styles.menu} ${montserrat.className}`}>
      <li>
        <strong>{t("title_pro")}</strong>
      </li>
      <li>
        <Link href={"/professionals/wedding-planners"}>
          {t("li_wedding_planners")}
        </Link>
      </li>
      <li>
        <Link href={"/professionals/event-organizers"}>
          {t("li_event_organizers")}
        </Link>
      </li>
      <li>
        <Link href={"/professionals/travel-agencies"}>
          {t("li_travel_agencies")}
        </Link>
      </li>
      <li>
        <Link href={"/professionals/conciergeries"}>
          {t("li_conciergeries")}
        </Link>
      </li>
    </ul>
  );
}
