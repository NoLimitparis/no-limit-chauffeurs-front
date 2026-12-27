"use client";

import { useRef, useState } from "react";
import styles from "@/app/styles/fleet/vehicle-page.module.css";

// Swipeable photo gallery with a "1 / 4" counter and arrows.
export default function VehicleGallery({ photos, label, prevLabel, nextLabel }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);

  const goTo = (i) => {
    const next = (i + photos.length) % photos.length;
    track.current?.children[next]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    setIndex(next);
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    // scrollLeft is negative on right-to-left pages (Arabic).
    setIndex(Math.round(Math.abs(el.scrollLeft) / el.clientWidth));
  };

  return (
    <div className={styles.gallery} aria-roledescription="carousel" aria-label={label}>
      <div className={styles.galleryTrack} ref={track} onScroll={onScroll}>
        {photos.map((photo, i) => (
          <figure key={photo.src} className={styles.slide} aria-label={`${i + 1} / ${photos.length}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src} alt={photo.alt} loading={i === 0 ? "eager" : "lazy"} />
          </figure>
        ))}
      </div>
      {photos.length > 1 && (
      <div className={styles.galleryBar}>
        <button type="button" onClick={() => goTo(index - 1)} aria-label={prevLabel}>‹</button>
        <span aria-live="polite" dir="ltr">{index + 1} / {photos.length}</span>
        <button type="button" onClick={() => goTo(index + 1)} aria-label={nextLabel}>›</button>
      </div>
      )}
    </div>
  );
}
