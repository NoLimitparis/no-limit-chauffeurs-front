"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { getPathname, usePathname } from "@/i18n/nvavigation";
import { routing } from "@/i18n/routing";
import Flag from "./Flag";
import { montserrat400 as montserrat } from "@/app/fonts";
import styles from "@/app/styles/navbar/language-switcher.module.css";

// Each language is named in its own language (labels in messages/*.json,
// LanguageSwitcher.languages). A locale added to routing.ts before its label
// exists still gets a name, from the browser.
function useLanguageName() {
  const t = useTranslations("LanguageSwitcher");
  return (code) => {
    const key = `languages.${code}`;
    if (t.has(key)) return t(key);
    try {
      const name = new Intl.DisplayNames([code], { type: "language" }).of(code);
      return name.charAt(0).toLocaleUpperCase(code) + name.slice(1);
    } catch {
      return code.toUpperCase();
    }
  };
}

export default function LanguageSwitcher({ variant = "desktop", onNavigate }) {
  const t = useTranslations("LanguageSwitcher");
  const locale = useLocale();
  const pathname = usePathname();
  const languageName = useLanguageName();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Same page in the other language. A full page load, so that <html lang>
  // (set in the root layout) follows. The query string and hash are added at
  // click time, which keeps the server render static.
  const choose = (event) => {
    setOpen(false);
    onNavigate?.();
    const extra = window.location.search + window.location.hash;
    if (extra) event.currentTarget.href += extra;
  };

  const items = routing.locales.map((code) => (
    <li key={code}>
      <a
        href={getPathname({ href: pathname, locale: code })}
        hrefLang={code}
        lang={code}
        aria-current={code === locale ? "true" : undefined}
        className={`${styles.option} ${code === locale ? styles.optionActive : ""}`}
        onClick={choose}
      >
        <Flag locale={code} className={styles.flag} />
        <span>{languageName(code)}</span>
      </a>
    </li>
  ));

  if (variant === "mobile") {
    return (
      <nav className={`${styles.mobile} ${montserrat.className}`} aria-label={t("label")}>
        <ul className={styles.mobileList}>{items}</ul>
      </nav>
    );
  }

  return (
    <div
      ref={rootRef}
      className={`${styles.desktop} ${montserrat.className}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          event.currentTarget.querySelector("button")?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${t("label")} (${languageName(locale)})`}
        onClick={() => setOpen((value) => !value)}
      >
        <Flag locale={locale} className={styles.flag} />
        <span className={styles.code}>{locale.toUpperCase()}</span>
        <svg className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`} width="12" height="8" viewBox="0 0 14 9" fill="none" aria-hidden="true">
          <path d="M1 1.5l6 6 6-6" stroke="#fff" strokeWidth="1.8" />
        </svg>
      </button>
      <ul id={listId} className={styles.dropdown} hidden={!open}>
        {items}
      </ul>
    </div>
  );
}
