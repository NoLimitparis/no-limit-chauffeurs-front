import styles from "../city-local/city-local.module.css";
import { montserrat400_700 as montserrat, notoSerifDisplay400 as noto } from "@/app/fonts";
import { getLocale } from "next-intl/server";
import { REGION_WELCOME } from "@/app/lib/region/region-welcome";

// Home page: a section for the countries a language is read in (see REGION_WELCOME).
// Shows nothing for a language without an entry.
export default async function RegionWelcome() {
  const content = REGION_WELCOME[await getLocale()];
  if (!content) return null;

  return (
    <section className={styles.local}>
      <h2 className={noto.className}>
        <i>{content.title}</i>
      </h2>
      <span className={styles.separator} />

      <div className={`${styles.text} ${montserrat.className}`}>
        {content.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className={styles.columns}>
        <div className={styles.routes}>
          <h3 className={noto.className}>{content.routesTitle}</h3>
          <ul className={montserrat.className}>
            {content.routes.map((r) => (
              <li key={r.trip}>
                <span>{r.trip}</span>
                <span className={styles.time}>{r.note}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.faq}>
          <h3 className={noto.className}>{content.faqTitle}</h3>
          {content.faq.map((item) => (
            <div key={item.q} className={montserrat.className}>
              <h4>{item.q}</h4>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
