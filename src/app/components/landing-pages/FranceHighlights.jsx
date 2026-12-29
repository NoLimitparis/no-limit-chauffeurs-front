import { getLocale, getTranslations } from "next-intl/server";
import { montserrat400_700 as montserrat, notoSerifDisplay600Italic as italic } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";
import { LANDING_LOCALES } from "@/app/lib/landing/locales";
import { FRANCE_EVENTS_PATH } from "@/app/lib/landing/navigation";
import { FRANCE_TOURS_PATH } from "@/app/lib/tours/navigation";
import LinkCards from "./LinkCards";
import styles from "./france-events.module.css";

const BLOCKS = [
  { group: "events", all: FRANCE_EVENTS_PATH },
  { group: "tours", all: FRANCE_TOURS_PATH },
];

// Below the cities of the France page: its events and its private tours.
export default async function FranceHighlights() {
  if (!LANDING_LOCALES.includes(await getLocale())) return null;
  const t = await getTranslations("Landing.FranceHighlights");

  return BLOCKS.map(({ group, all }) => (
    <section key={group} className={`${styles.events} ${montserrat.className}`}>
      <h2 className={italic.className}>{t(`${group}.title`)}</h2>
      <span className={styles.line} aria-hidden="true" />
      <p>{t(`${group}.paragraph`)}</p>
      <LinkCards group={group} />
      <Link href={all} className={styles.all}>{t(`${group}.all`)}</Link>
    </section>
  ));
}
