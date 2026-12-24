import { alternatesFor } from "@/app/lib/i18n/alternates";
import { seoValues } from "@/app/lib/pricing/seo";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { serviceJsonLd } from "@/app/lib/structured-data/pages/services";
import TransferCalculator from "@/app/components/pricing/TransferCalculator";
import TransferRules from "@/app/components/pricing/TransferRules";
import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import Hero from "@/app/components/services-page/Hero";
import SafetyService from "@/app/components/services-page/SafetyService";
import SubHero from "@/app/components/services-page/SubHero";
import { getLocale, getTranslations } from "next-intl/server";
import styles from "@/app/styles/services-page/airport-transfer.module.css";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import Argument from "@/app/components/services-page/Argument";
import { getElements } from "@/app/lib/airport-transfer/copywriting-airport-transfer";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("Services.Airport-transfer");
  const seo = seoValues(await getLocale());
  const locale = await getLocale();

  return {
    title: t("metadata.metatitle", seo),
    description: t("metadata.metadescription", seo),

    alternates: {
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/services/airport-transfer`, locale),
    },
  };
}

export default async function AirportTransferPage() {
  const t = await getTranslations("Services.Airport-transfer");
  const elements = getElements(t);
  const jsonLd = await serviceJsonLd("airport-transfer");

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <Hero
          title={elements.Hero.title}
          background={"/pages-services/airport-transfer/hero-bg-plaque.avif"}
        />
        <SubHero
          title={elements.subHero.title}
          paragraph={elements.subHero.paragraph}
        />
        <About
          title={elements.About.title}
          paragraph={elements.About.paragraph}
        />
        <SafetyService
          title={elements.SafetyService.title}
          paragraph={elements.SafetyService.paragraph}
        />
        <Fleet />
        {/* Paris prices first, then the transfer conditions (Yann, 22/12/2026). */}
        <TransferCalculator airports={["charles-de-gaulle", "orly", "le-bourget"]} />
        <TransferRules />
        <section className={styles.complementarySingleCardContainer}>
          <ComplementaryCard
            image={"/pages-services/airport-transfer/europe-icon.svg"}
            width={138}
            height={173}
            alt={elements.Europe.alt}
            title={elements.Europe.title}
            paragraph={elements.Europe.paragraph}
            marginTop={"240px"}
            marginBottom={"250px"}
            maxWidth={"838px"}
          />
        </section>
        <section className={styles.complementaryServicesContainer}>
          <ComplementaryCard
            image={"/arguments/icon-complementary-services.svg"}
            width={140}
            height={150}
            alt={elements.Europe.alt}
            title={elements.ComplementaryPremiumServices.title}
            paragraph={elements.ComplementaryPremiumServices.paragraph}
            maxWidth={"838px"}
          />
          <div className={styles.argumentsContainer}>
            <Argument
              title={elements.Arguments.meetGreetService.title}
              paragraph={elements.Arguments.meetGreetService.paragraph}
            />
            <Argument
              title={elements.Arguments.flightMonitoring.title}
              paragraph={elements.Arguments.flightMonitoring.paragraph}
            />
            <Argument
              title={elements.Arguments.bodyGuard.title}
              paragraph={elements.Arguments.bodyGuard.paragraph}
            />
          </div>
        </section>
        <section className={styles.why}>
          <ComplementaryCard
            image={"/arguments/icon-pricing.svg"}
            width={150}
            height={150}
            alt={elements.preBook.pricing.alt}
            title={elements.preBook.pricing.title}
            paragraph={elements.preBook.pricing.paragraph}
            maxWidth={"715px"}
          />
          <ComplementaryCard
            image={"/pages-services/airport-transfer/pre-book.svg"}
            width={171}
            height={150}
            alt={elements.preBook.whyPreBook.alt}
            title={elements.preBook.whyPreBook.title}
            paragraph={elements.preBook.whyPreBook.paragraph}
            maxWidth={"715px"}
          />
        </section>
        <section className={styles.cta}>
          <ComplementaryCard
            title={elements.Cta.title}
            paragraph={elements.Cta.paragraph}
            maxWidth={"838px"}
            button={elements.Cta.cta}
            link={"/contact"}
            marginBottom={"200px"}
            marginTop={"200px"}
          />
        </section>
      </main>
    </>
  );
}
