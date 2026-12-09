import styles from "@/app/styles/navbar/mobile-button.module.css";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300"],
  preload: false,
});

export default async function MobileButton() {
  const t = await getTranslations("Home.Navbar");

  return (
    <div className={styles.mobileButton}>
      <div className={styles.buttonsContainer}>
        <div className={`${styles.contactButton} ${roboto.className}`}>
          <div className={styles.overlay}></div>
          <Link href={"/contact"}>{t("contact_button")}</Link>
        </div>
        <Link href={"https://wa.link/capvtd"} target="_blank">
          <Image
            src={"/navbar/whatsapp-green.svg"}
            width={45}
            height={45}
            alt="WhatsApp logo"
          />
        </Link>
      </div>
    </div>
  );
}
