"use client";

import styles from "@/app/styles/contactPage/popup.module.css";
import { Montserrat } from "next/font/google";
import { useTranslations } from "next-intl";
import { usePopUp } from "@/app/contexts/FormPopUpContext";
import { useEffect } from "react";
import Image from "next/image";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700"],
  preload: false,
});

export default function PopUp() {
  const t = useTranslations("ContactPage.PopUp");
  const { isOpenPopUp, setIsOpenPopUp } = usePopUp();

  useEffect(() => {
    if (isOpenPopUp === true) {
      document.body.style.height = "100svh";
      document.body.style.overflow = "hidden";
    }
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
