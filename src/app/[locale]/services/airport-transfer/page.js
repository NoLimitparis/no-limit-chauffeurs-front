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
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { generateBreadCrumbService } from "@/app/lib/schemas/services-pages/serviceBreadCrumb";
import { AirportTransfer } from "@/app/lib/services-list-breadcrumb/servicesList";
import { GenerateAiportTransferSchema } from "@/app/lib/schemas/services-pages/airport-transfer/AirportTransferSchema";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("Services.Airport-transfer");
  const locale = await getLocale();

  return {
    title: t("metadata.metatitle"),
    description: t("metadata.metadescription"),

    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/services/airport-transfer`,
    },
  };
}

export default async function AirportTransferPage() {
  const t = await getTranslations("Services.Airport-transfer");
  const elements = getElements(t);
  const BreadcrumbService = await generateBreadCrumbService(AirportTransfer);
  const dataJsonld = await GenerateAiportTransferSchema();

  return (
    <>
      <JsonLd data={dataJsonld} />
      <JsonLd data={BreadcrumbService} />
      <main>
        <Hero
          title={elements.Hero.title}
          background={"/pages-services/airport-transfer/hero-bg.avif"}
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
