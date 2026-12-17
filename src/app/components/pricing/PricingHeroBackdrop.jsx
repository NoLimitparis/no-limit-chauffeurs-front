"use client";

import { useState } from "react";
import styles from "@/app/styles/pricing/pricing-hero.module.css";
import { usePricingCity } from "@/app/contexts/PricingCityContext";
import { cityKey } from "@/app/lib/pricing/city-hero-images";

// Background of the pricing hero: the hero image of the selected city.
// Each image already shown stays mounted, so switching back is instant
// and the new one fades in over the previous one.
export default function PricingHeroBackdrop() {
  const pricing = usePricingCity();
  const url = pricing ? pricing.heroImages[cityKey(pricing.city.name)] : undefined;
  const [shown, setShown] = useState(url ? [url] : []);

  // Add a newly selected image while rendering (React's pattern for state
  // derived from props), so it appears without an extra effect pass.
  if (url && !shown.includes(url)) setShown([...shown, url]);

  if (!shown.length) return null;

  return (
    <div className={styles.backdrop} aria-hidden="true">
      {shown.map((src) => (
        <div
          key={src}
          className={`${styles.backdropImage} ${src === url ? styles.backdropVisible : ""}`}
          style={{ backgroundImage: `url("${src}")` }}
        />
      ))}
      <div className={styles.backdropShade} />
    </div>
  );
}
