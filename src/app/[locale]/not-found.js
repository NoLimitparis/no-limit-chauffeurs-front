"use client";

import styles from "@/app/styles/404/404.module.css";
import Image from "next/image";
import { tinos700ItalicPreload as tinos, montserrat300_400Preload as montserrat } from "@/app/fonts/not-found";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("404");

  return (
    <section className={styles.errorContainer}>
      <div className={styles.error}>
        <Image
          className={styles.logoDesktop}
          src={"/logo.svg"}
          width={313}
          height={138}
          alt={t("alt")}
        />
        <Image
          className={styles.logoMobile}
          src={"/logo.svg"}
          width={173}
          height={76}
          alt={t("alt")}
        />
        <div className={styles.errorAndCode}>
          <h1 className={tinos.className}>{t("code")}</h1>
          <p className={montserrat.className}>{t("message")}</p>
        </div>
        <p className={`${montserrat.className} ${styles.information}`}>
          {t("information")}
        </p>
      </div>
    </section>
  );
}
