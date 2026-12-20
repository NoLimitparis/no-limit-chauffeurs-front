import { alternatesFor, ogBase } from "@/app/lib/i18n/alternates";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { toursOverviewJsonLd } from "@/app/lib/structured-data/pages/tours";
import { url } from "@/app/lib/structured-data/site";
import { FRANCE_TOURS_PATH } from "@/app/lib/tours/navigation";
import Hero from "@/app/components/b2b-pages/hero/Hero";
import DdayParagraph from "@/app/components/dday-pages/DdayParagraph";
import Fleet from "@/app/components/fleet/Fleet";
import Complementary from "@/app/components/b2b-pages/complementary/Complementary";
import TourCard from "@/app/components/tours/TourCard";
import styles from "@/app/components/tours/tours.module.css";
import { getTraduction } from "@/app/lib/tours/copywriting-tours";
import { getLocale, getTranslations } from "next-intl/server";
import TourPricing from "@/app/components/tours/TourPricing";
import { tourPrices } from "@/app/lib/pricing/tours";
import { euroFor } from "@/app/lib/i18n/label";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("ToursOverview");
  const locale = await getLocale();
  const title = t("metadata.title");
  const description = t("metadata.description");
  return {
    title,
    description,
    alternates: { ...alternatesFor(url(`/${locale}${FRANCE_TOURS_PATH}`), locale) },
    openGraph: {
      ...ogBase(await getLocale()), title, description, images: [url("/tours/hero.webp")] },
  };
}

export default async function ToursPage() {
  const t = await getTranslations("ToursOverview");
  const traduction = getTraduction(t);
  const tp = await getTranslations("TourPricing");
  const euro = euroFor(await getLocale());
  // Starting price (E-Class) shown on each card, from the same grid as the tour pages.
  const priceFor = (slug) => {
    const tour = tourPrices(slug);
    return tour ? tp.rich("card_from", { price: euro(tour.prices[0].price), strong: (c) => <strong>{c}</strong> }) : null;
  };
  const jsonLd = await toursOverviewJsonLd();

  return (
    <>
      <JsonLd data={jsonLd} />
      <main className={styles.overview}>
        <Hero variant="dday" fullHeight {...traduction.Hero}
          backgroundContent={<div className={styles.heroArt} aria-hidden="true" />} />

        <div className={styles.directory}>
          <section id="wine-tours" className={styles.category}>
            <DdayParagraph title={traduction.Wine.title} paragraph={traduction.Wine.paragraph}
              className={styles.categoryTitle} titleWidth={1040} />
            <div className={styles.grid}>
              {traduction.Wine.cards.map((card) => <TourCard key={card.slug} {...card} price={priceFor(card.slug)} />)}
            </div>
          </section>
          <section id="dday-tours" className={styles.category}>
            <DdayParagraph title={traduction.Dday.title} paragraph={traduction.Dday.paragraph}
              className={styles.categoryTitle} titleWidth={1040} />
            <div className={styles.grid}>
              {traduction.Dday.cards.map((card) => <TourCard key={card.slug} {...card} price={priceFor(card.slug)} />)}
            </div>
          </section>
        </div>

        <TourPricing />

        <section className={styles.service}>
          <div className={styles.glass}>
            <DdayParagraph {...traduction.Includes} />
            <DdayParagraph {...traduction.Travel} titleWidth={592} />
          </div>
        </section>

        <section className={styles.safety}>
          <div className={styles.safetyCopy}>
            <DdayParagraph {...traduction.Safety} titleWidth={592} italic={false} titleSize={40} />
          </div>
        </section>

        <Fleet variant="dday" />
        <Complementary variant="dday"
          title1={traduction.Why.title} paragraph1={traduction.Why.paragraph}
          image1="/tours/why.webp" width1={188} height1={150} alt1=""
          title2={traduction.Booking.title} paragraph2={traduction.Booking.paragraph}
          image2="/tours/booking.webp" width2={167} height2={149} alt2=""
          button={traduction.Booking.cta} link="/contact" />
      </main>
    </>
  );
}
