import styles from "@/app/styles/footer/footer-address.module.css";
import { Link } from "@/i18n/nvavigation";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  weight: ["700", "400"],
});

export default function FooterAddress() {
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
            <strong>No Limit Chauffeur</strong>
            <br />
            5 rue Guy de Maupassant
            <br />
            Paris, 75016
          </Link>
        </p>
      </div>
    </div>
  );
}
