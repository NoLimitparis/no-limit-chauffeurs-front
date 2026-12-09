"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Noto_Serif_Display } from "next/font/google";
import Image from "next/image";
import styles from "@/app/styles/partners/partners.module.css";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

const partners = [
  { src: "/partners/dorchester-collection.svg", name: "Dorchester Collection", width: 16000, height: 1734 },
  { src: "/partners/four-seasons-paris.svg", name: "Four Seasons Hotel George V, Paris", width: 220, height: 102 },
  { src: "/partners/bgn.webp", name: "BGN", width: 1418, height: 610 },
  { src: "/partners/geos-group.webp", name: "GEOS Groupe ADIT", width: 190, height: 88 },
];

function PartnerGroup({ clone = false }) {
  // Repeat the sequence inside each segment to keep wider screens filled.
  return (
    <ul className={`${styles.group} ${clone ? styles.clone : ""}`} aria-hidden={clone || undefined}>
      {[...partners, ...partners].map(({ src, name, width, height }, index) => {
        const duplicate = index >= partners.length;
        return (
          <li
            key={`${src}-${index}`}
            className={duplicate ? styles.duplicate : undefined}
            aria-hidden={duplicate || undefined}
          >
            <Image
              src={src}
              alt={clone || duplicate ? "" : name}
              width={width}
              height={height}
              loading="eager"
              unoptimized
              className={styles.logo}
            />
          </li>
        );
      })}
    </ul>
  );
}

export default function Partners() {
  const t = useTranslations("Home.Partners");
  const [paused, setPaused] = useState(false);

  return (
    <section className={styles.partners} aria-labelledby="partners-title">
      <div className={styles.heading}>
        <h2 id="partners-title" className={noto.className}>
          <i>{t("title")}</i>
        </h2>
        <span className={styles.separator} aria-hidden="true" />
        <button
          type="button"
          className={styles.pauseButton}
          onClick={() => setPaused((value) => !value)}
          aria-label={t(paused ? "play" : "pause")}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            {paused ? (
              <path d="M3 1.5 10 6 3 10.5Z" />
            ) : (
              <path d="M2.5 1.5h2v9h-2zm5 0h2v9h-2z" />
            )}
          </svg>
        </button>
      </div>
      <div className={styles.marquee}>
        <div className={styles.track} data-paused={paused}>
          <PartnerGroup />
          <PartnerGroup clone />
        </div>
      </div>
    </section>
  );
}
