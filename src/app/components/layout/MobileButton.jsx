import styles from "@/app/styles/navbar/mobile-button.module.css";
import { Link } from "@/i18n/nvavigation";
import { getLocale, getTranslations } from "next-intl/server";
import { hasWeChat, telegramHref, whatsappHref } from "@/app/lib/contact/whatsapp";
import WeChatButton from "./WeChatButton";
import Image from "next/image";
import { roboto300 as roboto } from "@/app/fonts";

export default async function MobileButton() {
  const t = await getTranslations("Home.Navbar");
  const locale = await getLocale();

  return (
    <div className={styles.mobileButton}>
      <div className={styles.buttonsContainer}>
        <div className={`${styles.contactButton} ${roboto.className}`}>
          <div className={styles.overlay}></div>
          <Link href={"/contact"}>{t("contact_button_mobile")}</Link>
        </div>
        {hasWeChat(locale) && <WeChatButton />}
        <Link href={whatsappHref(locale)} target="_blank">
          <Image
            src={"/navbar/whatsapp-green.svg"}
            width={45}
            height={45}
            alt={t("alt_whatsapp")}
          />
        </Link>
        {telegramHref(locale) && (
          <Link href={telegramHref(locale)} target="_blank">
            <Image src={"/navbar/telegram.svg"} width={45} height={45} alt={t("alt_telegram")} />
          </Link>
        )}
      </div>
    </div>
  );
}
