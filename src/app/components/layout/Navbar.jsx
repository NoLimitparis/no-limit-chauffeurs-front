"use client";

import styles from "@/app/styles/navbar/navbar.module.css";
import Image from "next/image";
import { Montserrat, Roboto } from "next/font/google";
import { Link } from "@/i18n/nvavigation";
import { useTranslations } from "next-intl";
import { useMenu } from "@/app/contexts/MobileMenuContext";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300"],
});

export default function Navbar() {
  const t = useTranslations("Home.Navbar");
  const { open, setOpen } = useMenu();

  return (
    <nav className={`${styles.navbar}`}>
      <div className={styles.logoMenuContainer}>
        <Link href={"/"}>
          <Image
            src={"/logo.svg"}
            width={120}
            height={53}
            alt="No Limit Chauffeurs logo"
          />
        </Link>
        <ul className={montserrat.className}>
          <li>
            <Link href={`/#services`}>{t("menu_item1")}</Link>
          </li>
          <li>
            <Link href={"/#professionnals"}>{t("menu_item2")}</Link>
          </li>
          <li>
            <Link href={'/prices'}>{t("menu_item3")}</Link>
          </li>
        </ul>
      </div>
      <Image
        onClick={() => setOpen(!open)}
        className={styles.burgerIcon}
        src={!open ? "/navbar/burger-menu.svg" : "/navbar/cross.svg"}
        width={45}
        height={32}
        alt="Burger menu icon"
      />
      <div className={styles.contactContainer}>
        <div className={`${styles.buttonContact} ${roboto.className}`}>
          <div className={styles.overlay}></div>
          <Link href={"/contact"}>{t("contact_button")}</Link>
        </div>
        <Image
          src={"/navbar/whatsapp.svg"}
          width={45}
          height={45}
          alt="WhatsApp logo"
        />
      </div>
    </nav>
  );
}
