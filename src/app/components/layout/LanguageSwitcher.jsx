"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/nvavigation";
import { routing } from "@/i18n/routing";
import styles from "@/app/styles/navbar/language-switcher.module.css";
import { montserrat400 as montserrat } from "@/app/fonts";

// Drapeaux en SVG : les emojis drapeaux ne s'affichent pas sous Windows.
const FLAGS = {
  en: (
    <svg viewBox="0 0 60 30" aria-hidden="true">
      <clipPath id="ls-uk-s"><path d="M0,0 v30 h60 v-30 z" /></clipPath>
      <clipPath id="ls-uk-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
      <g clipPath="url(#ls-uk-s)">
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#ls-uk-t)" stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  ),
  fr: (
    <svg viewBox="0 0 3 2" aria-hidden="true">
      <rect width="1" height="2" x="0" fill="#002654" />
      <rect width="1" height="2" x="1" fill="#fff" />
      <rect width="1" height="2" x="2" fill="#CE1126" />
    </svg>
  ),
  it: (
    <svg viewBox="0 0 3 2" aria-hidden="true">
      <rect width="1" height="2" x="0" fill="#009246" />
      <rect width="1" height="2" x="1" fill="#fff" />
      <rect width="1" height="2" x="2" fill="#CE2B37" />
    </svg>
  ),
  es: (
    <svg viewBox="0 0 3 2" aria-hidden="true">
      <rect width="3" height="2" fill="#AA151B" />
      <rect width="3" height="1" y="0.5" fill="#F1BF00" />
    </svg>
  ),
  // Portuguese: the site's Portuguese is written for Brazil, so the flag is Brazil's.
  pt: (
    <svg viewBox="0 0 3 2" aria-hidden="true">
      <rect width="3" height="2" fill="#009C3B" />
      <path d="M1.5,0.17 L2.78,1 L1.5,1.83 L0.22,1 z" fill="#FFDF00" />
      <circle cx="1.5" cy="1" r="0.5" fill="#002776" />
      <path d="M1.03,0.86 Q1.55,0.74 1.98,1.1" stroke="#fff" strokeWidth="0.09" fill="none" />
    </svg>
  ),
  de: (
    <svg viewBox="0 0 5 3" aria-hidden="true">
      <rect width="5" height="1" y="0" fill="#000" />
      <rect width="5" height="1" y="1" fill="#DD0000" />
      <rect width="5" height="1" y="2" fill="#FFCE00" />
    </svg>
  ),
  nl: (
    <svg viewBox="0 0 9 6" aria-hidden="true">
      <rect width="9" height="2" y="0" fill="#AE1C28" />
      <rect width="9" height="2" y="2" fill="#FFF" />
      <rect width="9" height="2" y="4" fill="#21468B" />
    </svg>
  ),
  // Russian flag, like the other languages (Yann, 20/12/2026; it replaced a neutral "RU" badge).
  ru: (
    <svg viewBox="0 0 9 6" aria-hidden="true">
      <rect width="9" height="2" y="0" fill="#FFF" />
      <rect width="9" height="2" y="2" fill="#0039A6" />
      <rect width="9" height="2" y="4" fill="#D52B1E" />
    </svg>
  ),
  // Indian version (/en-in/): flag of India with its 24-spoke Ashoka Chakra (Yann, 21/12/2026).
  "en-in": (
    <svg viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#FFFFFF" />
      <rect width="30" height="6.67" y="0" fill="#FF9933" />
      <rect width="30" height="6.67" y="13.33" fill="#138808" />
      <circle cx="15" cy="10" r="2.8" fill="none" stroke="#000080" strokeWidth="0.4" />
      <g stroke="#000080" strokeWidth="0.18"><path d="M15,10 L17.60,10.00" /><path d="M15,10 L17.51,10.67" /><path d="M15,10 L17.25,11.30" /><path d="M15,10 L16.84,11.84" /><path d="M15,10 L16.30,12.25" /><path d="M15,10 L15.67,12.51" /><path d="M15,10 L15.00,12.60" /><path d="M15,10 L14.33,12.51" /><path d="M15,10 L13.70,12.25" /><path d="M15,10 L13.16,11.84" /><path d="M15,10 L12.75,11.30" /><path d="M15,10 L12.49,10.67" /><path d="M15,10 L12.40,10.00" /><path d="M15,10 L12.49,9.33" /><path d="M15,10 L12.75,8.70" /><path d="M15,10 L13.16,8.16" /><path d="M15,10 L13.70,7.75" /><path d="M15,10 L14.33,7.49" /><path d="M15,10 L15.00,7.40" /><path d="M15,10 L15.67,7.49" /><path d="M15,10 L16.30,7.75" /><path d="M15,10 L16.84,8.16" /><path d="M15,10 L17.25,8.70" /><path d="M15,10 L17.51,9.33" /></g>
      <circle cx="15" cy="10" r="0.5" fill="#000080" />
    </svg>
  ),
  // Chinese (simplified): flag of the People's Republic of China.
  zh: (
    <svg viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#EE1C25" />
      <path d="M5.00,2.00 L5.67,4.07 L7.85,4.07 L6.09,5.35 L6.76,7.43 L5.00,6.15 L3.24,7.43 L3.91,5.35 L2.15,4.07 L4.33,4.07 z M9.14,2.51 L9.62,1.97 L9.25,1.34 L9.91,1.63 L10.39,1.08 L10.33,1.80 L11.00,2.09 L10.29,2.25 L10.22,2.97 L9.85,2.35 z M11.01,4.14 L11.66,3.82 L11.56,3.10 L12.07,3.62 L12.72,3.30 L12.38,3.95 L12.88,4.47 L12.17,4.34 L11.83,4.99 L11.73,4.27 z M11.04,6.73 L11.76,6.70 L11.96,6.00 L12.21,6.68 L12.94,6.66 L12.37,7.10 L12.62,7.79 L12.01,7.38 L11.44,7.83 L11.64,7.13 z M9.22,8.38 L9.90,8.63 L10.35,8.06 L10.32,8.79 L11.00,9.05 L10.30,9.24 L10.26,9.96 L9.87,9.36 L9.16,9.55 L9.62,8.98 z" fill="#FFFF00" />
    </svg>
  ),
  // Korean: flag of South Korea (Taegukgi), Korean SEO report, 21/12/2026.
  ko: (
    <svg viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#FFFFFF" />
      <circle cx="15" cy="10" r="5" fill="#0047A0" />
      <path d="M10.84,7.23 A5,5 0 0 1 19.16,12.77 A2.5,2.5 0 0 0 15,10 A2.5,2.5 0 0 1 10.84,7.23 Z" fill="#CD2E3A" />
      <g fill="#000000"><g transform="translate(7.72 5.15) rotate(-56.31)"><rect x="-2.5" y="-1.665" width="5" height="0.83" /><rect x="-2.5" y="-0.415" width="5" height="0.83" /><rect x="-2.5" y="0.835" width="5" height="0.83" /></g><g transform="translate(22.28 14.85) rotate(-56.31)"><rect x="-2.5" y="-1.665" width="2.29" height="0.83" /><rect x="0.21" y="-1.665" width="2.29" height="0.83" /><rect x="-2.5" y="-0.415" width="2.29" height="0.83" /><rect x="0.21" y="-0.415" width="2.29" height="0.83" /><rect x="-2.5" y="0.835" width="2.29" height="0.83" /><rect x="0.21" y="0.835" width="2.29" height="0.83" /></g><g transform="translate(22.28 5.15) rotate(56.31)"><rect x="-2.5" y="-1.665" width="2.29" height="0.83" /><rect x="0.21" y="-1.665" width="2.29" height="0.83" /><rect x="-2.5" y="-0.415" width="5" height="0.83" /><rect x="-2.5" y="0.835" width="2.29" height="0.83" /><rect x="0.21" y="0.835" width="2.29" height="0.83" /></g><g transform="translate(7.72 14.85) rotate(56.31)"><rect x="-2.5" y="-1.665" width="5" height="0.83" /><rect x="-2.5" y="-0.415" width="2.29" height="0.83" /><rect x="0.21" y="-0.415" width="2.29" height="0.83" /><rect x="-2.5" y="0.835" width="5" height="0.83" /></g></g>
    </svg>
  ),
  // Japanese: flag of Japan (Hinomaru).
  ja: (
    <svg viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#FFFFFF" />
      <circle cx="15" cy="10" r="6" fill="#BC002D" />
    </svg>
  ),
  // Arabic: one version for Saudi Arabia, the Emirates, Qatar, Kuwait and Bahrain, so a neutral badge
  // with the letter ع (first letter of "Arabic" in Arabic) instead of one country's flag.
  ar: (
    <svg viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#1c1c1c" />
      <rect x="0.75" y="0.75" width="28.5" height="18.5" fill="none" stroke="#ffc151" strokeWidth="1.5" />
      <text x="15" y="12.6" textAnchor="middle" fontSize="14" fontWeight="600" fill="#ffc151" fontFamily="Tahoma, Arial, sans-serif">ع</text>
    </svg>
  ),
  // Turkish: flag of Turkey (crescent and star). One Turkish version for Turkey and Azerbaijan (Turkish SEO report, 21/12/2026).
  tr: (
    <svg viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#E30A17" />
      <circle cx="10.5" cy="10" r="5" fill="#FFFFFF" />
      <circle cx="11.75" cy="10" r="4" fill="#E30A17" />
      <path d="M13.67,10.00 L15.40,9.44 L15.40,7.62 L16.47,9.09 L18.19,8.53 L17.12,10.00 L18.19,11.47 L16.47,10.91 L15.40,12.38 L15.40,10.56 z" fill="#FFFFFF" />
    </svg>
  ),
};

// Nom de chaque langue écrit dans cette langue (convention des sélecteurs).
const NAMES = { en: "English", "en-in": "English (India)", fr: "Français", it: "Italiano", es: "Español", pt: "Português", de: "Deutsch", nl: "Nederlands", ru: "Русский", zh: "中文", ko: "한국어", ja: "日本語", tr: "Türkçe", ar: "العربية" };
const LABEL = { en: "Choose language", "en-in": "Choose language", fr: "Choisir la langue", it: "Scegli la lingua", es: "Elegir idioma", pt: "Escolher idioma", de: "Sprache wählen", nl: "Taal kiezen", ru: "Выбрать язык", zh: "选择语言", ko: "언어 선택", ja: "言語を選択", tr: "Dil seçin", ar: "اختيار اللغة" };

export default function LanguageSwitcher({ variant = "desktop", onNavigate }) {
  const locale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = Object.fromEntries(searchParams?.entries() ?? []);
  const isMobile = variant === "mobile";
  const [open, setOpen] = useState(false);
  const listId = useId();
  const rootRef = useRef(null);

  // Desktop: close the list on a click outside it or on Escape.
  useEffect(() => {
    if (!open || isMobile) return;
    const onPointer = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        rootRef.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, isMobile]);

  // One button with the current flag, which unfolds the list of every
  // language (flag + name), so the navbar keeps its room however many
  // languages we add. Mobile: the list unfolds inside the menu.
  // Desktop: the list drops down under the navbar.
  return (
    <div
      ref={rootRef}
      className={isMobile ? styles.mobile : `${styles.desktop} ${montserrat.className}`}
      onBlur={(event) => {
        if (!isMobile && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={listId}
        aria-label={LABEL[locale] ?? LABEL.en}
        title={isMobile ? undefined : NAMES[locale]}
        onClick={() => setOpen(!open)}
      >
        {FLAGS[locale]}
        {isMobile && <span lang={locale}>{NAMES[locale]}</span>}
        <svg
          className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
          width="14"
          height="9"
          viewBox="0 0 14 9"
          fill="none"
          aria-hidden="true"
        >
          <path d="M1 1.5l6 6 6-6" stroke="#fff" strokeWidth="1.6" />
        </svg>
      </button>
      <ul
        id={listId}
        hidden={!open}
        className={isMobile ? styles.mobileList : styles.desktopList}
        aria-label={LABEL[locale] ?? LABEL.en}
      >
        {routing.locales.map((l) => (
          <li key={l}>
            <Link
              href={{ pathname, query }}
              locale={l}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "true" : undefined}
              className={`${styles.flag} ${l === locale ? styles.active : ""}`}
              onClick={() => {
                setOpen(false);
                onNavigate?.();
              }}
            >
              {FLAGS[l]}
              <span>{NAMES[l]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
