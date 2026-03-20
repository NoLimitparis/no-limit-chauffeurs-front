import styles from "@/app/styles/footer/footer-address.module.css";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  weight: ["700", "400"],
  preload: false,
});

export default async function FooterAddress() {
  const t = await getTranslations("Home.Footer.Address");

  return (
    <div className={styles.footerAddressContainer}>
      <div className={styles.address}>
        <p className={roboto.className}>
          <Link
            href={
              "https://www.google.com/maps/place/5+Rue+Guy+de+Maupassant,+75116+Paris/@48.8627032,2.2707174,16z/data=!4m6!3m5!1s0x47e66556a00c994b:0xdaa062e4d541fcb2!8m2!3d48.8627032!4d2.2732923!16s%2Fg%2F11yf7wrj5h?entry=ttu&g_ep=EgoyMDI2MDEyOC4wIKXMDSoKLDEwMDc5MjA3M0gBUAM%3D"
            }
            target="_blank"
          >
            {t.rich("paris_address", {
              strong: (chunks) => <strong>{chunks}</strong>,
              br: () => <br />,
            })}
          </Link>
        </p>
      </div>
      <div className={styles.address}>
        <p className={roboto.className}>
          <Link
            href={
              "https://www.google.com/maps/place/33+Bd+du+General+Leclerc,+06240+Beausoleil/@43.7454295,7.4234628,17z/data=!3m1!4b1!4m6!3m5!1s0x12cdc27b5f32ad45:0x703bda808bf2e44!8m2!3d43.7454296!4d7.4283337!16s%2Fg%2F11vpy_b8_3?entry=ttu&g_ep=EgoyMDI2MDIwNC4wIKXMDSoKLDEwMDc5MjA3M0gBUAM%3D"
            }
            target="_blank"
          >
            {t.rich("riviera_address", {
              strong: (chunks) => <strong>{chunks}</strong>,
              br: () => <br />,
            })}
          </Link>
        </p>
      </div>
    </div>
  );
}
