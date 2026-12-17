"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import styles from "@/app/styles/partners/partners.module.css";

const partners = [
  { src: "/partners/dorchester-collection.svg", name: "Dorchester Collection", width: 16000, height: 1734 },
  { src: "/partners/four-seasons-paris.svg", name: "Four Seasons Hotel George V, Paris", width: 220, height: 102 },
  { src: "/partners/bgn.webp", name: "BGN", width: 1418, height: 610 },
  { src: "/partners/geos-group.webp", name: "GEOS Groupe ADIT", width: 190, height: 88 },
  { src: "/partners/nexus-exclusive-solutions.webp", name: "Nexus Exclusive Solutions", width: 1928, height: 281 },
  { src: "/partners/monaco-circuit.svg", name: "Circuit de Monaco", width: 184282, height: 60000 },
  { src: "/partners/monaco-yacht-show.webp", name: "Monaco Yacht Show", width: 378, height: 199 },
  { src: "/partners/four-seasons-preferred-partner.webp", name: "Four Seasons Preferred Partner", width: 163, height: 79 },
  { src: "/partners/virtuoso-member.webp", name: "Virtuoso Member", width: 171, height: 80 },
  { src: "/partners/santa-barbara-travel-bureau.webp", name: "Santa Barbara Travel Bureau", width: 316, height: 87 },
  { src: "/partners/aussie-specialist.webp", name: "Aussie Specialist – Tourism Australia", width: 660, height: 660 },
  { src: "/partners/national-limousine-association.webp", name: "National Limousine Association", width: 296, height: 90 },
  { src: "/partners/paris-air-show.webp", name: "Paris Air Show – Le Bourget", width: 270, height: 148 },
  { src: "/partners/gran-premio-italia-monza-2026.webp", name: "Formula 1 Gran Premio d'Italia 2026 – Monza", width: 800, height: 240 },
  { src: "/partners/gran-premio-espana-madrid-2026.webp", name: "Formula 1 Gran Premio de España – Madrid 2026", width: 666, height: 182 },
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
    <section className={styles.partners} aria-label={t("title")}>
      <div className={styles.marquee}>
        <div className={styles.track} data-paused={paused}>
          <PartnerGroup />
          <PartnerGroup clone />
        </div>
      </div>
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
    </section>
  );
}
