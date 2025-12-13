"use client";

import { useMenu } from "@/app/contexts/MobileMenuContext";
import { useTranslations } from "next-intl";
import styles from "@/app/styles/navbar/mobile-menu.module.css";
import { useEffect } from "react";
import { Link } from "@/i18n/nvavigation";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
});

export default function MobileMenu() {
  const t = useTranslations("Home.Navbar");
  const { open, setOpen } = useMenu();

  useEffect(() => {
    if (open) {
      document.body.style.height = "100svh";
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.height = "auto";
      document.body.style.overflow = "visible";
    }
  }, [open]);

  return (
    <div
      className={styles.mobileMenu}
      style={!open ? { display: "none" } : { display: "flex" }}
    >
      <div className={`${styles.menu} ${montserrat.className}`}>
        <Link onClick={() => setOpen(false)} href={"/#services"}>
          {t("menu_item1")}
        </Link>
        <Link onClick={() => setOpen(false)} href={"/#professionnals"}>
          {t("menu_item2")}
        </Link>
        <Link onClick={() => setOpen(false)} href={"/#contact"}>
          {t("menu_item3")}
        </Link>
      </div>
    </div>
  );
}
