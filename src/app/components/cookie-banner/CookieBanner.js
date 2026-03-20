"use client";

import CookieConsent from "react-cookie-consent";
import { useTranslations } from "next-intl";
import styles from "@/app/styles/cookie-banner/cookie-banner.module.css";
import Image from "next/image";
import { Montserrat } from "next/font/google";
import { useRouter } from "next/navigation";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

export default function CookieBanner() {
  const t = useTranslations("Home");

  const router = useRouter();

  const handleAccept = () => {
    router.refresh();
  };

  const handleDecline = () => {
    router.refresh();
  };

  return (
    <CookieConsent
      cookieName="cookie-consent"
      disableStyles
      enableDeclineButton
      onAccept={handleAccept}
      onDecline={handleDecline}
      buttonText={t("Cookies.cookie_accept_all")}
      declineButtonText={t("Cookies.cookie_decline_all")}
      containerClasses={styles.container}
      buttonClasses={`${styles.acceptButton} ${montserrat.className}`}
      buttonWrapperClasses={`${styles.buttonsContainer} ${montserrat.className}`}
      declineButtonClasses={`${styles.declineButton} ${montserrat.className}`}
    >
      <div className={styles.content}>
        <Image
          src={"/cookie-banner/cookie.svg"}
          width={102}
          height={105}
          alt="Icon representing a cookie"
        />
        <p className={montserrat.className}>
          {t.rich("Cookies.cookie_consent_text", {
            strong: (chunks) => <strong>{chunks}</strong>,
          })}
        </p>
      </div>
    </CookieConsent>
  );
}
