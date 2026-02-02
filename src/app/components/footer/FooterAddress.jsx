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
              "https://www.google.com/maps/place/66+Rue+Eug%C3%A8ne+Caron,+92400+Courbevoie/@48.8970027,2.2410048,16z/data=!3m1!4b1!4m6!3m5!1s0x47e665070be827a7:0xeea5d3c4357a846a!8m2!3d48.8970027!4d2.2435797!16s%2Fg%2F11c16wd920?entry=ttu&g_ep=EgoyMDI2MDEyOC4wIKXMDSoKLDEwMDc5MjA3M0gBUAM%3D"
            }
            target="_blank"
          >
            <strong>No Limit Chauffeur</strong>
            <br />
            Agence de Courbevoie La Défense
            <br />
            66 rue Eugène Caron
            <br />
            Courbevoie, 92400
          </Link>
        </p>
      </div>
    </div>
  );
}
