"use client";

import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/nvavigation";
import { routing } from "@/i18n/routing";
import styles from "@/app/styles/navbar/language-switcher.module.css";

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
};

// Nom de chaque langue écrit dans cette langue (convention des sélecteurs).
const NAMES = { en: "English", fr: "Français", it: "Italiano", es: "Español" };
const LABEL = { en: "Choose language", fr: "Choisir la langue", it: "Scegli la lingua", es: "Elegir idioma" };

export default function LanguageSwitcher({ variant = "desktop", onNavigate }) {
  const locale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = Object.fromEntries(searchParams?.entries() ?? []);

  return (
    <ul
      className={`${styles.switcher} ${variant === "mobile" ? styles.mobile : ""}`}
      aria-label={LABEL[locale] ?? LABEL.en}
    >
      {routing.locales.map((l) => (
        <li key={l} className={l === locale ? styles.current : undefined}>
          <Link
            href={{ pathname, query }}
            locale={l}
            hrefLang={l}
            lang={l}
            title={NAMES[l]}
            aria-label={NAMES[l]}
            aria-current={l === locale ? "true" : undefined}
            className={`${styles.flag} ${l === locale ? styles.active : ""}`}
            onClick={onNavigate}
          >
            {FLAGS[l]}
            {variant === "mobile" && <span>{NAMES[l]}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
