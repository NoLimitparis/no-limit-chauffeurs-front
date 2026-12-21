import Image from "next/image";
import dimensions from "./asset-dimensions.json";
import styles from "./dday.module.css";

export function Art({ file, className = "", style, priority = false, sizes = "100vw" }) {
  const [width, height] = dimensions[file];
  return (
    <Image
      src={file}
      alt=""
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      className={className}
      style={style}
    />
  );
}

function Layers({ images, priority }) {
  if (!images) return null;
  const layers = typeof images === "string"
    ? [{ file: images, style: { objectFit: "cover" } }]
    : Array.isArray(images) ? images : [images];
  return layers.map(({ file, style }, i) => (
    // The key must not look like an address: Google read "/dday/x.png-0" from the
    // page data and listed it as a 404.
    <Art key={`layer-${i}`} file={file} className={styles.layer} style={style} priority={priority} />
  ));
}

export function ResponsiveLayers({ desktop, mobile = desktop, priority = false }) {
  return (
    <>
      <div className={styles.desktopArt}><Layers images={desktop} priority={priority} /></div>
      <div className={styles.mobileArt}><Layers images={mobile} priority={priority} /></div>
    </>
  );
}

export function DdayBackground({ desktop, mobile, hero = false, fade = false }) {
  return (
    <div className={styles.background} aria-hidden="true">
      <ResponsiveLayers desktop={desktop} mobile={mobile} priority={hero} />
      {hero && <div className={styles.heroGradient} />}
      {!hero && fade && <div className={styles.fade} />}
    </div>
  );
}

export function ResponsiveIcon({ file, mobileFile = file, className }) {
  return (
    <div className={className} aria-hidden="true">
      <Art file={file} className={styles.desktopArt} />
      <Art file={mobileFile} className={styles.mobileArt} />
    </div>
  );
}

export function DdayPhoto({ desktop, mobile, border, mobileBorder = border, map = false }) {
  return (
    <div className={`${styles.photo} ${map ? styles.map : ""}`} aria-hidden="true">
      {border && (
        <div className={styles.photoBorder}>
          <Art file={border} className={styles.desktopArt} sizes="443px" />
          <Art file={mobileBorder} className={styles.mobileArt} sizes="323px" />
        </div>
      )}
      <div className={styles.photoCrop}>
        <ResponsiveLayers desktop={desktop} mobile={mobile} />
      </div>
    </div>
  );
}

export function DdayWave({ desktop, mobile }) {
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={styles.desktopArt}><Art file={desktop} className={styles.wave} /></div>
      <div className={styles.mobileArt}><Art file={mobile} className={styles.wave} /></div>
    </div>
  );
}
