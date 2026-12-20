import { alternatesFor, ogBase } from "@/app/lib/i18n/alternates";
import { notFound, permanentRedirect } from "next/navigation";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { whatsappHref } from "@/app/lib/contact/whatsapp";
import { montserrat300_400_500 as montserrat, notoSerifDisplay700Italic as noto } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import VehicleGallery from "@/app/components/fleet/VehicleGallery";
import {
  minimumHours,
  EXTRA_KILOMETRE_RATES,
  INCLUDED_KM_PER_HOUR,
} from "@/app/lib/pricing/rates";
import { getVehiclePage, getParisPrices } from "@/app/lib/fleet/vehicle-pages";
import { euroFor, euroCentsFor } from "@/app/lib/i18n/label";
import styles from "@/app/styles/fleet/vehicle-page.module.css";

// Content comes from Strapi (vehicle model) and is refreshed every hour.
export const revalidate = 3600;


// Keep "S-Class", "E-Class", "S-Klasse"… on one line (non-breaking hyphen).
const keepTogether = (name) => name.replace(/-(Class|Klasse)/g, "\u2011$1");
// "Mercedes-Benz S-Class" → "S-Class" for short headings.
const shortName = (name) => name.replace(/^Mercedes-(Benz|Maybach) /, "");
// "€120" in English, "120 €" in French.
const euro = (value, locale) => euroFor(locale)(value);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const locale = await getLocale();
  const { page } = await getVehiclePage(slug, locale);
  if (!page) return {};
  const t = await getTranslations("VehiclePage");
  const prices = getParisPrices(page);
  const from = prices ? t("meta_from", { price: euro(prices.transfer, locale) }) : "";
  return {
    title: page.metaTitle,
    description:
      page.metaDescription ?? t("meta_fallback", { name: page.name, tagline: page.tagline ?? "", from }),
    alternates: { ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/fleet/${page.slug}`, locale) },
    openGraph: { ...ogBase(locale), ...(page.image ? { images: [{ url: page.image }] } : {}) },
  };
}

function Stat({ value, label }) {
  return (
    <div className={styles.stat}>
      <span className={noto.className}>{value}</span>
      <small>{label}</small>
    </div>
  );
}

export default async function VehiclePage({ params }) {
  const { slug } = await params;
  const locale = await getLocale();
  const { page, pages } = await getVehiclePage(slug, locale);
  if (!page) notFound();
  if (page.slug !== slug) permanentRedirect(`/${locale}/fleet/${page.slug}`);
  const t = await getTranslations("VehiclePage");

  const prices = getParisPrices(page);
  const kmRate = prices ? EXTRA_KILOMETRE_RATES[prices.index] : null;
  const minHours = prices ? minimumHours({}, prices.vehicle) : null;
  const others = pages.filter((v) => v.slug !== slug);

  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "https://nolimitchauffeur.com";
  const pageUrl = `${base}/${locale}/fleet/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: t("ld_name", { name: page.name }),
        serviceType: t("ld_service"),
        description: page.intro[0] ?? page.tagline,
        url: pageUrl,
        ...(page.image && { image: page.image }),
        provider: { "@type": "Organization", name: "No Limit Chauffeur", url: base },
        areaServed: [{ "@type": "City", name: "Paris" }, { "@type": "Place", name: "Europe" }],
        ...(prices && {
          offers: {
            "@type": "Offer",
            price: prices.transfer,
            priceCurrency: "EUR",
            description: t("ld_offer"),
          },
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t("ld_home"), item: `${base}/${locale}` },
          { "@type": "ListItem", position: 2, name: page.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <main className={`${styles.page} ${montserrat.className}`}>
        <section className={styles.hero}>
          <div className={styles.heroIn}>
            <div className={styles.heroText}>
              {page.category && <p className={styles.category}>{page.category}</p>}
              <h1 className={noto.className}>{keepTogether(page.name)}</h1>
              {page.tagline && <p className={styles.tagline}>{page.tagline}</p>}
              <Image className={styles.sep} src="/separator.svg" width={118} height={1} alt="" />
              <div className={styles.stats}>
                {page.seats != null && <Stat value={page.seats} label={t("stat_passengers", { count: page.seats })} />}
                {page.luggage != null && <Stat value={page.luggage} label={t("stat_suitcases", { count: page.luggage })} />}
                <Stat value={1} label={t("stat_chauffeur")} />
              </div>
              <div className={styles.ctas}>
                <Link className={styles.btn} href="/contact">{t("book_vehicle")}</Link>
                <a className={`${styles.btn} ${styles.ghost}`} href={whatsappHref(locale)} target="_blank" rel="noopener noreferrer">
                  {t("whatsapp")}
                </a>
              </div>
            </div>
            {page.photos.length > 0 && <VehicleGallery photos={page.photos} label={t("gallery_label", { name: page.name })} prevLabel={t("prev_photo")} nextLabel={t("next_photo")} />}
          </div>
        </section>

        <section className={styles.about}>
          <div className={styles.aboutIn}>
            <div>
              <h2 className={noto.className}>{t("experience", { name: shortName(page.name) })}</h2>
              {page.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {page.description && page.description !== page.tagline && <p>{page.description}</p>}
              <p>{t("chauffeur_paragraph")}</p>
              {page.specs.length > 0 && (
                <dl className={styles.specs}>
                  {page.specs.map((spec) => (
                    <div key={spec.libelle}>
                      <dt>{spec.libelle}</dt>
                      <dd>{spec.valeur}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            {(page.idealFor.length > 0 || page.equipment.length > 0) && (
              <div className={styles.idealFor}>
                {page.idealFor.length > 0 && (
                  <>
                    <h3>{t("ideal_for")}</h3>
                    <ul>{page.idealFor.map((item) => <li key={item}>{item}</li>)}</ul>
                  </>
                )}
                {page.equipment.length > 0 && (
                  <>
                    <h3 className={styles.onBoard}>{t("on_board")}</h3>
                    <ul>{page.equipment.map((item) => <li key={item}>{item}</li>)}</ul>
                    <p className={styles.mayVary}>
                      {t("may_vary")}
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </section>

        <section className={styles.glance}>
          <div className={styles.in}>
            <h2 className={noto.className}>{t("glance")}</h2>
            <div className={styles.glanceGrid}>
              {prices ? (
                <>
                  <div>
                    <small>{t("transfer_from")}</small>
                    <strong className={noto.className}>{euro(prices.transfer, locale)}</strong>
                    <p>{t("transfer_note")}</p>
                  </div>
                  <div>
                    <small>{t("hourly_from")}</small>
                    <strong className={noto.className}>{euro(prices.hourly, locale)}<span>{t("per_hour")}</span></strong>
                    <p>{t("hourly_note", { hours: minHours, km: INCLUDED_KM_PER_HOUR })}</p>
                  </div>
                  <div>
                    <small>{t("extra_km")}</small>
                    <strong className={noto.className}>{euroCentsFor(locale)(kmRate)}</strong>
                    <p>{t("extra_km_note")}</p>
                  </div>
                </>
              ) : (
                <div className={styles.wide}>
                  <small>{t("rates")}</small>
                  <strong className={noto.className}>{t("on_request")}</strong>
                  <p>{t("on_request_note")}</p>
                </div>
              )}
              <div>
                <small>{t("airport_include")}</small>
                <p>{t("airport_include_note")}</p>
              </div>
            </div>
            <p className={styles.glanceNote}>
              {t.rich("glance_note", { link: (chunks) => <Link href="/pricing">{chunks}</Link> })}
            </p>
            <div className={styles.downloads}>
              <a href="/pricing/no-limit-chauffeur-rate-card-en.pdf" download>{t("dl_full_en")}</a>
              <a href="/pricing/no-limit-chauffeur-rate-card.pdf" download>{t("dl_full_fr")}</a>
              <a href="/pricing/no-limit-chauffeur-rate-card-alps-winter-en.pdf" download>{t("dl_alps_en")}</a>
              <a href="/pricing/no-limit-chauffeur-rate-card-alps-winter.pdf" download>{t("dl_alps_fr")}</a>
            </div>
          </div>
        </section>

        <section className={styles.steps}>
          <div className={styles.in}>
            <h2 className={noto.className}>{t("steps_title")}</h2>
            <ol>
              <li>
                <span className={noto.className}>1</span>
                <h3>{t("step1_title")}</h3>
                <p>{t("step1_text")}</p>
              </li>
              <li>
                <span className={noto.className}>2</span>
                <h3>{t("step2_title")}</h3>
                <p>{t("step2_text")}</p>
              </li>
              <li>
                <span className={noto.className}>3</span>
                <h3>{t("step3_title")}</h3>
                <p>{t("step3_text")}</p>
              </li>
            </ol>
            <div className={styles.ctasCenter}>
              <Link className={styles.btn} href="/contact">{t("book_named", { name: shortName(page.name) })}</Link>
              <a className={`${styles.btn} ${styles.ghost}`} href={whatsappHref(locale)} target="_blank" rel="noopener noreferrer">
                {t("whatsapp")}
              </a>
            </div>
          </div>
        </section>

        {others.length > 0 && (
          <section className={styles.others}>
            <div className={styles.in}>
              <h2 className={noto.className}>{t("others")}</h2>
              <div className={styles.otherGrid}>
                {others.map((v) => (
                  <Link key={v.slug} href={`/fleet/${v.slug}`} className={styles.otherCard}>
                    <div className={styles.otherPic} style={v.image ? { backgroundImage: `url('${v.image}')` } : undefined} />
                    <div className={styles.otherBody}>
                      {v.category && <small>{v.category}</small>}
                      <h3>{keepTogether(v.name)}</h3>
                      <p>{t("others_meta", { seats: v.seats, luggage: v.luggage })}</p>
                      <span className={styles.discover}>{t("discover")}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
