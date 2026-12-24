import { seoValues } from "@/app/lib/pricing/seo";
import { alternatesFor, ogBase } from "@/app/lib/i18n/alternates";
import Image from "next/image";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { airportJsonLd } from "@/app/lib/structured-data/pages/airports";
import { url } from "@/app/lib/structured-data/site";
import Hero from "@/app/components/services-page/Hero";
import Fleet from "@/app/components/fleet/Fleet";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import Argument from "@/app/components/services-page/Argument";
import DdayParagraph from "@/app/components/dday-pages/DdayParagraph";
import TransferRules from "@/app/components/pricing/TransferRules";
import AirportPhoto from "@/app/components/airports/AirportPhoto";
import { getTraduction } from "@/app/lib/airports/fiumicino/copywriting-fiumicino";
import styles from "@/app/components/airports/airports.module.css";
import { getLocale, getTranslations } from "next-intl/server";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("Airports.Fiumicino");
  const seo = seoValues(await getLocale());
  const locale = await getLocale();
  const title = t("metadata.title", seo);
  const description = t("metadata.description", seo);
  return {
    title,
    description,
    alternates: { ...alternatesFor(url(`/${locale}/airports/fiumicino`), locale) },
    openGraph: {
      ...ogBase(await getLocale()), title, description, images: [url("/airports/fiumicino/hero.webp")] },
  };
}

export default async function FiumicinoPage() {
  const t = await getTranslations("Airports.Fiumicino");
  const traduction = getTraduction(t);
  const jsonLd = await airportJsonLd("fiumicino");

  return (
    <>
      <JsonLd data={jsonLd} />
      <main className={styles.airport}>
        <Hero variant="airport" background="/airports/fiumicino/hero.webp" title={traduction.Hero.title} />

        <section className={styles.intro}>
          <div className={styles.introRow}>
            <AirportPhoto src="/airports/fiumicino/arrival.webp" portrait />
            <div className={styles.introCopy}>
              <DdayParagraph {...traduction.Intro} align="left" />
            </div>
          </div>
        </section>

        <section className={styles.navigation} style={{ backgroundImage: "url('/airports/fiumicino/terminal-plaque.webp')" }}>
          <div className={styles.navigationCopy}>
            <DdayParagraph {...traduction.Navigation} />
          </div>
        </section>

        <section className={styles.travel}>
          <div className={styles.travelCopy}>
            <DdayParagraph {...traduction.Travel} titleWidth={592}
              beforeTitle={<Image className={styles.infinity} src="/airports/infinity.svg" width={172} height={69} alt="" />} />
          </div>
        </section>

        <section className={styles.safety}>
          <div className={styles.safetyRow}>
            <AirportPhoto src="/airports/security.webp" />
            <DdayParagraph {...traduction.Safety} align="left" italic={false} titleSize={40} />
          </div>
        </section>

        <Fleet variant="dday" />
        <TransferRules />

        <section className={styles.complementary}>
          <ComplementaryCard {...traduction.Complementary}
            image="/airports/complementary.svg" width={140} height={150} alt="" maxWidth="715px" />
          <div className={styles.arguments}>
            <Argument {...traduction.MeetGreet} maxWidth="538px" />
            <Argument {...traduction.FlightMonitoring} maxWidth="538px" />
            <Argument {...traduction.Bodyguard} maxWidth="538px" />
            <Argument {...traduction.Vip} maxWidth="538px" />
          </div>
        </section>

        <section className={styles.pricing}>
          <ComplementaryCard {...traduction.Pricing} image="/airports/pricing.svg"
            width={150} height={150} alt="" maxWidth="715px" />
          <ComplementaryCard {...traduction.PreBook} image="/airports/pre-book.webp"
            width={170} height={150} alt="" maxWidth="715px" />
        </section>

        <section className={styles.booking}>
          <ComplementaryCard {...traduction.Booking} maxWidth="715px" />
        </section>

        <section className={styles.otherAirports}>
          <AirportPhoto src="/airports/ciampino/hero-plaque.webp" dark />
          <DdayParagraph {...traduction.OtherAirports} align="left" />
        </section>
      </main>
    </>
  );
}
