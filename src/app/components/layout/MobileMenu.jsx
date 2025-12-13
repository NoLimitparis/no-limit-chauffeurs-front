"use client";

import { useMenu } from "@/app/contexts/MobileMenuContext";
import { useTranslations } from "next-intl";
import styles from "@/app/styles/navbar/mobile-menu.module.css";
import { useEffect } from "react";

export default function MobileMenu() {
  const t = useTranslations("Home.Navbar");
  const { open } = useMenu();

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
      MobileMenu
    </div>
  );
}
