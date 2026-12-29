import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { notoSerifDisplay400 as serif } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";
import { FRANCE_EVENTS, FRANCE_TOURS } from "@/app/lib/landing/navigation";
import styles from "./france-events.module.css";

const GROUPS = {
  events: { namespace: "Home.Navbar.Dropdown_events", items: FRANCE_EVENTS },
  tours: { namespace: "ToursOverview", items: FRANCE_TOURS },
};

// Photo cards leading to the events or to the private tours of France.
export default async function LinkCards({ group, paragraph, framed = false }) {
  const { namespace, items } = GROUPS[group];
  const t = await getTranslations(namespace);
  return (
    <div className={`${styles.cards} ${framed ? styles.framed : ""}`}>
      {items.map(({ id, href, photo, image, labelKey }) => (
        <Link key={id} href={href} className={styles.card}>
          <span className={styles.photo}>
            <Image src={image ?? `/landing/${photo}.webp`} alt="" fill sizes="(max-width: 768px) 100vw, 430px" />
          </span>
          <span className={`${styles.name} ${serif.className}`}>{t(labelKey ?? id)}</span>
          {paragraph?.(id) && <span className={styles.about}>{paragraph(id)}</span>}
        </Link>
      ))}
    </div>
  );
}
