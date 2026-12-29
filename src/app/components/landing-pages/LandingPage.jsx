import Image from "next/image";
import { getTranslations } from "next-intl/server";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import Fleet from "@/app/components/fleet/Fleet";
import Complementary from "@/app/components/b2b-pages/complementary/Complementary";
import {
  montserrat400_700 as montserrat,
  notoSerifDisplay400 as serif,
  notoSerifDisplay600Italic as italic,
  notoSerifDisplay700Italic as boldItalic,
} from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";
import { LANDING_LINKS, LANDING_PAGES, landingIcon, landingPhoto } from "@/app/lib/landing/pages";
import { landingJsonLd, landingLocale } from "@/app/lib/landing/metadata";
import { FRANCE_EVENTS, FRANCE_EVENTS_PATH } from "@/app/lib/landing/navigation";
import EventPicker from "./EventPicker";
import LinkCards from "./LinkCards";
import { WAVES, golden, svgMatrix } from "@/app/lib/landing/gradient";
import styles from "./landing.module.css";

// Bold and links written as tags in the texts, e.g. <paris>Paris chauffeur service</paris>.
const TAGS = {
  strong: (chunks) => <strong>{chunks}</strong>,
  ...Object.fromEntries(Object.entries(LANDING_LINKS).map(([tag, href]) => [
    tag,
    function LandingLink(chunks) { return <Link href={href}>{chunks}</Link>; },
  ])),
};

const reader = (t) => (key) => (t.has(key) ? t.rich(key, TAGS) : null);

// ---------- Small pieces ----------

const Line = () => <span className={styles.line} aria-hidden="true" />;

const Title = ({ children, width, plain = false, as: Tag = "h2" }) => children && (
  <Tag
    className={`${styles.title} ${plain ? `${styles.plain} ${serif.className}` : italic.className}`}
    style={width ? { maxWidth: width } : undefined}
  >
    {children}
  </Tag>
);

const Text = ({ children }) => children && <p className={styles.text}>{children}</p>;

const Icon = ({ name }) => (
  // eslint-disable-next-line @next/next/no-img-element -- small SVG, nothing to optimise
  <img className={`${styles.icon} ${name === "convoy" ? styles.wideIcon : ""}`} src={landingIcon(name)} alt="" width={96} height={96} loading="lazy" />
);

function Backdrop({ layers, wave }) {
  if (!layers && !wave) return null;
  return (
    <div className={styles.backdrop} aria-hidden="true">
      {wave && (
        <>
          <svg viewBox="0 0 1 1" preserveAspectRatio="none">
            <image href="/landing/waves.webp" width="1" height="1" preserveAspectRatio="none" transform={svgMatrix(WAVES[wave].matrix)} />
          </svg>
          <div style={{ backgroundImage: WAVES[wave].fade }} />
        </>
      )}
      {layers && <div style={{ backgroundImage: layers.join(",") }} />}
    </div>
  );
}

// Full-width photo; on a phone it keeps the part chosen in the mobile design.
function Scene({ photo, mobile = {}, shift = 0, priority = false }) {
  const { height = 460, sx = 1, tx = 0, sy = 1, ty = 0, fade = 0.45 } = mobile;
  return (
    <div
      className={styles.scene}
      aria-hidden="true"
      style={{
        "--shift": `${-shift}%`,
        "--m-height": `${height}px`,
        "--m-image": `${100 / sy}%`,
        "--m-top": `${(-100 * ty) / sy}%`,
        "--m-x": `${sx < 1 ? (100 * tx) / (1 - sx) : 50}%`,
        "--m-fade": `${fade * 100}%`,
      }}
    >
      <Image src={landingPhoto(photo)} alt="" fill sizes="(max-width: 768px) 250vw, 100vw" priority={priority} />
    </div>
  );
}

const Photo = ({ name }) => (
  <div className={styles.photo} aria-hidden="true">
    <div><Image src={landingPhoto(name)} alt="" fill sizes="(max-width: 768px) 100vw, 640px" /></div>
  </div>
);

// ---------- Sections ----------

// Every event of FRANCE_EVENTS is listed: a new event page joins the list by itself.
async function Events({ path }) {
  const t = await getTranslations("Home.Navbar.Dropdown_events");
  const items = [{ id: "overview", href: FRANCE_EVENTS_PATH }, ...FRANCE_EVENTS].map(({ id, href }) => ({ href, name: t(id) }));
  return <EventPicker label={t("choose")} items={items} current={path} />;
}

function Hero({ t, text, path, photo, titleWidth, shift, mobile }) {
  return (
    <section className={styles.hero} style={{ "--m-title-top": `${mobile.top ?? 320}px` }}>
      <Scene photo={photo} mobile={mobile} shift={shift} priority />
      <h1 className={boldItalic.className} style={{ maxWidth: titleWidth + 40 }}>{t("Hero.title")}</h1>
      {path.startsWith("/events/") && <Events path={path} />}
      <Line />
      <p className={styles.lead}>{text("Hero.paragraph")}</p>
      <Line />
      <div className={styles.invite}>
        <p>{t("Hero.before_cta")}</p>
        <Link href="/contact" className={styles.pill}>{t("Hero.cta")}</Link>
      </div>
    </section>
  );
}

function Glass({ text, section: { key, photo, side = "center", icon, titleWidth, mobile } }) {
  return (
    <section className={`${styles.glass} ${styles[side]} ${photo ? styles.onPhoto : ""}`} style={photo && { "--m-card-top": `${mobile?.top ?? 300}px` }}>
      {photo && <Scene photo={photo} mobile={mobile} />}
      <div className={styles.glassCard}>
        {icon && <Icon name={icon} />}
        <Title width={titleWidth}>{text(`${key}.title`)}</Title>
        <Line />
        <Text>{text(`${key}.paragraph`)}</Text>
      </div>
    </section>
  );
}

function Split({ text, section: { key, photo, side = "start", titleWidth } }) {
  return (
    <section className={`${styles.split} ${side === "end" ? styles.photoEnd : ""}`}>
      <Photo name={photo} />
      <div className={styles.copy}>
        <Title plain width={titleWidth}>{text(`${key}.title`)}</Title>
        <Line />
        <Text>{text(`${key}.paragraph`)}</Text>
      </div>
    </section>
  );
}

function Band({ text, section: { key, icon, titleWidth } }) {
  return (
    <section className={styles.band}>
      <div className={styles.bandCard}>
        <div className={styles.bandHead}>
          <Icon name={icon} />
          <div>
            <Title width={titleWidth}>{text(`${key}.title`)}</Title>
            <Line />
          </div>
        </div>
        <Text>{text(`${key}.paragraph`)}</Text>
      </div>
    </section>
  );
}

const Heading = ({ text, name, titleWidth }) => text(`${name}.title`) && (
  <div className={styles.heading}>
    <Title width={titleWidth}>{text(`${name}.title`)}</Title>
    <Line />
    <Text>{text(`${name}.paragraph`)}</Text>
  </div>
);

function Cards({ text, section: { key, cards, columns = 2, gap, titleWidth } }) {
  return (
    <section className={styles.cards} style={{ gap }}>
      <Heading text={text} name={key} titleWidth={titleWidth} />
      <div className={`${styles.grid} ${columns === 3 ? styles.three : ""}`}>
        {cards.map((card) => {
          const title = text(`${key}.cards.${card}.title`);
          return (
            <div key={card} className={styles.card}>
              <Icon name={card} />
              <Title plain as="h3">{title}</Title>
              {title && <Line />}
              <Text>{text(`${key}.cards.${card}.paragraph`)}</Text>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function PhotoCards({ text, section: { key, cards, titleWidth } }) {
  return (
    <section className={styles.cards} style={{ gap: 70 }}>
      <Heading text={text} name={key} titleWidth={titleWidth} />
      <div className={styles.grid}>
        {Object.entries(cards).map(([card, [photo, width]]) => (
          <div key={card} className={styles.photoCard}>
            <div className={styles.cardPhoto} aria-hidden="true">
              <Image src={landingPhoto(photo)} alt="" fill sizes="(max-width: 768px) 100vw, 765px" />
            </div>
            <div className={styles.card}>
              <Title plain as="h3" width={width}>{text(`${key}.cards.${card}.title`)}</Title>
              <Line />
              <Text>{text(`${key}.cards.${card}.paragraph`)}</Text>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Links({ text, section: { key, group, titleWidth } }) {
  return (
    <section className={styles.cards} style={{ gap: 70 }}>
      <Heading text={text} name={key} titleWidth={titleWidth} />
      <LinkCards group={group} paragraph={(id) => text(`${key}.cards.${id}.paragraph`)} framed />
    </section>
  );
}

function Itinerary({ text, section: { key, cards } }) {
  return (
    <section className={styles.itinerary}>
      <div className={styles.rail}>
        {Object.entries(cards).map(([step, width]) => (
          <div key={step} className={styles.step}>
            <div className={styles.stop}><Icon name={step} /></div>
            <div className={styles.stepCopy}>
              <Title width={width}>{text(`${key}.cards.${step}.title`)}</Title>
              <Line />
              <Text>{text(`${key}.cards.${step}.paragraph`)}</Text>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Includes({ text, section: { key, travel } }) {
  return (
    <section className={styles.includes}>
      <div className={styles.includesCard}>
        <Title>{text(`${key}.title`)}</Title>
        <Image className={styles.steps} src="/landing/steps.webp" alt="" width={1140} height={216} sizes="570px" />
        <Text>{text(`${key}.paragraph`)}</Text>
      </div>
      {travel && (
        <div className={`${styles.includesCard} ${styles.travelCard}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/landing/infinity.svg" alt="" width={172} height={69} loading="lazy" />
          <Title>{text(`${travel}.title`)}</Title>
          <Line />
          <Text>{text(`${travel}.paragraph`)}</Text>
        </div>
      )}
    </section>
  );
}

function Safety({ text, section: { key, photo, titleWidth } }) {
  return (
    <section className={styles.safety}>
      <div className={styles.wave} aria-hidden="true" />
      <Photo name={photo} />
      <div className={styles.copy}>
        <Title plain width={titleWidth}>{text(`${key}.title`)}</Title>
        <Line />
        <Text>{text(`${key}.paragraph`)}</Text>
      </div>
    </section>
  );
}

function Closing({ t, text }) {
  return (
    <div className={styles.closing}>
      <Complementary
        variant="dday"
        title1={t("Why.title")}
        paragraph1={text("Why.paragraph")}
        image1="/dday/78a6b.png"
        width1={215}
        height1={150}
        alt1=""
        title2={t("Book.title")}
        paragraph2={text("Book.paragraph")}
        image2="/dday/71112.png"
        width2={169}
        height2={150}
        alt2=""
        button={t("Book.cta")}
        link="/contact"
      />
    </div>
  );
}

const SECTIONS = {
  glass: Glass, split: Split, band: Band, cards: Cards, photoCards: PhotoCards, links: Links,
  itinerary: Itinerary, includes: Includes, safety: Safety,
};

export default async function LandingPage({ name }) {
  await landingLocale();
  const { path, color, hero, sections } = LANDING_PAGES[name];
  const t = await getTranslations(`Landing.${name}`);
  const text = reader(t);

  return (
    <>
      <JsonLd data={await landingJsonLd(name)} />
      <main className={`${styles.page} ${montserrat.className}`} style={{ "--page-color": color }}>
        <Hero t={t} text={text} path={path} {...hero} />
        {sections.map((section, i) => {
          const { type, key, layers, wave } = section;
          if (type === "fleet") return <Fleet key="fleet" variant="dday" />;
          if (type === "closing") return <Closing key="closing" t={t} text={text} />;
          if (type === "strip") return <div key={`strip-${i}`} className={styles.strip} aria-hidden="true"><Image src={landingPhoto(section.photo)} alt="" fill sizes="100vw" /></div>;
          const Section = SECTIONS[type];
          return (
            <div key={key} className={styles.block}>
              {type === "includes"
                ? <Backdrop wave="A" layers={section.travel ? [golden] : undefined} />
                : <Backdrop wave={wave} layers={layers} />}
              <Section t={t} text={text} section={section} />
            </div>
          );
        })}
      </main>
    </>
  );
}
