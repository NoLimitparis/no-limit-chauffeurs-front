"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { WECHAT_ID, WECHAT_LINK, WECHAT_QR } from "@/app/lib/contact/whatsapp";
import styles from "@/app/styles/navbar/wechat.module.css";

// WeChat button (Chinese pages): WeChat has no web link that adds a contact,
// so the button opens a small panel with the WeChat ID to copy (and the QR code once Yann sends it).
export default function WeChatButton() {
  const t = useTranslations("Home.Navbar.wechat");
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(WECHAT_ID);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button type="button" className={styles.trigger} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={t("title")}>
        <Image src="/navbar/wechat.svg" width={45} height={45} alt={t("alt")} />
      </button>
      {open && createPortal(
        <div className={styles.backdrop} onClick={() => setOpen(false)}>
          <div className={styles.panel} role="dialog" aria-modal="true" aria-label={t("title")} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label={t("close")}>×</button>
            <Image src="/navbar/wechat.svg" width={48} height={48} alt="" />
            <p className={styles.title}>{t("title")}</p>
            {WECHAT_QR && (
              <a href={WECHAT_LINK} target="_blank" rel="noopener noreferrer">
                <Image src={WECHAT_QR} width={200} height={200} alt={t("alt_qr")} className={styles.qr} />
              </a>
            )}
            <p className={styles.label}>{t("id_label")}</p>
            <p className={styles.id}>{WECHAT_ID}</p>
            <button type="button" className={styles.copy} onClick={copy}>{copied ? t("copied") : t("copy")}</button>
            <p className={styles.hint}>{t("hint")}</p>
          </div>
        </div>,
        // Portal: the navbar and the mobile pill would otherwise trap the fixed panel inside them.
        document.body
      )}
    </>
  );
}
