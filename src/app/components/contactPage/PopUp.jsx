"use client";

import styles from "@/app/styles/contactPage/popup.module.css";
import { montserrat700 as montserrat } from "@/app/fonts";
import { useTranslations } from "next-intl";
import { usePopUp } from "@/app/contexts/FormPopUpContext";
import { useEffect } from "react";
import Image from "next/image";

export default function PopUp() {
  const t = useTranslations("ContactPage.PopUp");
  const { isOpenPopUp, setIsOpenPopUp } = usePopUp();

  useEffect(() => {
    if (!isOpenPopUp) return;
    // The page behind stays still while the pop-up is open, and scrolls again once it is closed.
    document.body.style.height = "100svh";
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.height = "";
      document.body.style.overflow = "";
    };
  }, [isOpenPopUp]);

  return (
    <div
      className={styles.popupOverlay}
      style={
        isOpenPopUp
          ? { display: "flex", justifyContent: "center", alignItems: "center" }
          : { display: "none" }
      }
    >
      <div className={`${styles.popupContainer} ${montserrat.className}`}>
        <Image
          src={"/contactPage/icon-popup.svg"}
          width={158}
          height={68}
          alt={t("alt")}
        />
        <p>{t("text")}</p>
        <button onClick={() => setIsOpenPopUp(false)} className={styles.cta}>
          {t("cta")}
        </button>
      </div>
    </div>
  );
}
