import Image from "next/image";
import { Noto_Serif_Display } from "next/font/google";
import Hero from "@/app/components/b2b-pages/hero/Hero";
import Paragraph from "@/app/components/b2b-pages/reusable/paragraph/Paragraph";
import Fleet from "@/app/components/fleet/Fleet";
import Complementary from "@/app/components/b2b-pages/complementary/Complementary";
import dimensions from "@/app/lib/dday/asset-dimensions.json";
import RichCopy from "./RichCopy";
import styles from "./dday.module.css";

const italic = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["italic"],
  preload: false,
});

function Art({ file, className = "", style, priority = false, sizes = "100vw" }) {
  const [width, height] = dimensions[file];
  return <Image src={file} alt="" width={width} height={height} sizes={sizes}
    priority={priority} className={className} style={style} />;
}

function Layers({ images, priority = false }) {
  return images?.map(({ file, style }, i) => <Art key={`${file}-${i}`} file={file}
    className={styles.layer} style={style} priority={priority} />);
}

function Background({ block, hero = false, wave = false }) {
  const gradient = hero ? styles.heroGradient : block.gradient || block.type === "includes" ? styles.fade : "";
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={styles.desktopArt}>
        {wave ? <Art file={block.wave} className={styles.wave} /> : <Layers images={block.images} priority={hero} />}
      </div>
      <div className={styles.mobileArt}>
        {wave ? <Art file={block.mobile.wave} className={styles.wave} /> : <Layers images={block.mobile.images} priority={hero} />}
      </div>
      {!wave && gradient && <div className={gradient} />}
    </div>
  );
}

function CopyBlock({ block, beforeTitle, afterSeparator, className = "" }) {
  return (
    <Paragraph
      title={block.title}
      paragraph={<RichCopy copy={block.copy} />}
      titleClassName={block.italic ? italic.className : ""}
      className={`${styles.copy} ${block.align === "left" ? styles.left : ""} ${className}`}
      fontSize={`${block.size === 40 ? 40 : 45}px`}
      style={{ "--mobile-heading": `${block.mobile?.size === 25 || (block.size === 40 && !block.italic) ? 25 : 30}px` }}
      maxWidthTitle={block.titleWidth ? `${block.titleWidth}px` : undefined}
      maxWidthParagraph="740px"
      beforeTitle={beforeTitle}
      afterSeparator={afterSeparator}
    />
  );
}

function Photo({ block }) {
  return (
    <div className={`${styles.photo} ${block.map ? styles.map : ""}`} aria-hidden="true">
      {block.border && <div className={styles.photoBorder}>
        <Art file={block.border} className={styles.desktopArt} sizes="443px" />
        <Art file={block.mobile.border || block.border} className={styles.mobileArt} sizes="323px" />
      </div>}
      <div className={styles.photoCrop}>
        <div className={styles.desktopArt}><Layers images={block.images} /></div>
        <div className={styles.mobileArt}><Layers images={block.mobile.images} /></div>
      </div>
    </div>
  );
}

function Icon({ file, mobileFile, className }) {
  return <div className={className} aria-hidden="true">
    <Art file={file} className={styles.desktopArt} />
    <Art file={mobileFile || file} className={styles.mobileArt} />
  </div>;
}

function TourSection({ block }) {
  if (block.type === "includes") {
    return <section className={styles.includes}>
      <Background block={block} />
      <div className={`${styles.glassCard} ${styles.includesCard}`}>
        <CopyBlock block={block} afterSeparator={
          <div className={styles.infographic}>
            <Icon file={block.infographic} mobileFile={block.mobile.infographic} />
            <span className={styles.rule} />
          </div>
        } />
      </div>
      <div className={styles.glassCard}>
        <CopyBlock block={block.travel} beforeTitle={
          <Icon file={block.infinity} mobileFile={block.mobile.infinity} className={styles.infinity} />
        } />
      </div>
    </section>;
  }
  if (block.type === "safety") {
    return <section className={styles.safety}>
      <Background block={block} wave />
      <div className={styles.splitInner}>
        <Photo block={block} />
        <CopyBlock block={block} className={styles.splitCopy} />
      </div>
    </section>;
  }
  if (block.type === "glass") {
    return <section className={`${styles.glass} ${block.align === "left" ? styles.glassLeft : ""} ${block.mobile.separatePhoto ? styles.separatePhoto : ""} ${block.dark ? styles.dark : ""}`}>
      <Background block={block} />
      <div className={styles.glassCard}><CopyBlock block={block} /></div>
    </section>;
  }
  if (block.type === "split") {
    return <section className={`${styles.split} ${block.compact ? styles.compact : ""}`}>
      <div className={`${styles.splitInner} ${block.reverse ? styles.reverse : ""}`}>
        <Photo block={block} />
        <CopyBlock block={block} className={styles.splitCopy} />
      </div>
    </section>;
  }
  return <section className={`${styles.centerSection} ${block.type === "icon" ? styles.iconSection : styles.compact}`}>
    <CopyBlock block={block} beforeTitle={block.icon && <Icon file={block.icon} mobileFile={block.mobile.icon} className={styles.landmarkIcon} />} />
  </section>;
}

export default function DdayTour({ tour }) {
  const [why, booking] = tour.complementary;
  return (
    <main className={styles.tour}>
      <Hero variant="dday" title={tour.hero.title} paragraph={<RichCopy copy={tour.hero.copy} />}
        beforeCta="Share your travel plans and let us arrange" cta="your private chauffeur"
        backgroundContent={<Background block={tour.hero} hero />} />
      {tour.sections.map((block) => <TourSection key={block.title} block={block} />)}
      <Fleet variant="dday" />
      <Complementary variant="dday"
        title1={why.title} paragraph1={<RichCopy copy={why.copy} />}
        image1={why.image} width1={215} height1={150} alt1=""
        title2={booking.title} paragraph2={<RichCopy copy={booking.copy} />}
        image2={booking.image} width2={169} height2={150} alt2=""
        button="Request your personalized quote" link="/contact" />
    </main>
  );
}
