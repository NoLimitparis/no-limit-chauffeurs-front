import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { montserrat400_700 as montserrat, notoSerifDisplay400 as serif, notoSerifDisplay600Italic as italic } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";
import { LANDING_LOCALES } from "@/app/lib/landing/locales";
import { FRANCE_EVENTS } from "@/app/lib/landing/navigation";
import styles from "./france-events.module.css";

// Block of the France page leading to the pages of the French events.
export default async function FranceEvents() {
  const locale = await getLocale();
  if (!LANDING_LOCALES.includes(locale)) return null;
  const t = await getTranslations("Home.Navbar.Dropdown_events");

  return (
    <section className={`${styles.events} ${montserrat.className}`}>
      <h2 className={italic.className}>{t("france_title")}</h2>
      <span className={styles.line} aria-hidden="true" />
      <p>{t("france_paragraph")}</p>
      <div className={styles.cards}>
        {FRANCE_EVENTS.map(({ id, href, photo }) => (
          <Link key={id} href={href} className={styles.card}>
            <span className={styles.photo}>
              <Image src={`/landing/${photo}.webp`} alt="" fill sizes="(max-width: 768px) 100vw, 400px" />
            </span>
            <span className={`${styles.name} ${serif.className}`}>{t(id)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
