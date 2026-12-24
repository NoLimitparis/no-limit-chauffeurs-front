import CityServiceLocal from "@/app/components/city-local/CityServiceLocal";
import { alternatesFor } from "@/app/lib/i18n/alternates";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { cityServiceJsonLd } from "@/app/lib/structured-data/pages/services";
import TransferRules from "@/app/components/pricing/TransferRules";
import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import Hero from "@/app/components/services-page/Hero";
import SafetyService from "@/app/components/services-page/SafetyService";
import SubHero from "@/app/components/services-page/SubHero";
import { getTranslations } from "next-intl/server";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import styles from "@/app/styles/services-page/airport-transfer.module.css";
import { getElements } from "@/app/lib/airport-transfer/copywriting-airport-transfer-city";
import Argument from "@/app/components/services-page/Argument";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

export const revalidate = 3600;

export const generateMetadata = async ({ params }) => {
  const t = await getTranslations("Services.Airport-transfer");
  const locale = await getLocale();

  const p = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?filters[slug][$eq]=${p.city}&locale=${strapiLocale(locale)}&populate=*`,
    { next: { revalidate: 3600 } },
  );

  const data = await res.json();

  const city = data.data[0];

  return {
    title: t.rich("metadata.metatitle_city", {
      cityName: city.nom_ville,
    }),

    description: t.rich("metadata.metadescription_city", {
      cityName: city.nom_ville,
    }),

    alternates: {
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/${city.country.slug}/${city.slug}/services/airport-transfer`, locale),
    },
  };
};

export default async function AirportTransferCityPage({ params }) {
  const t = await getTranslations("Services.Airport-transfer");
  const locale = await getLocale();

  const p = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?filters[slug][$eq]=${p.city}&locale=${strapiLocale(locale)}&populate=*`,
    { next: { revalidate: 3600 } },
  );

  const data = await res.json();

  const city = data.data[0];

  if (!city) {
    notFound();
  }

  const elements = getElements(t, city);
  const jsonLd = await cityServiceJsonLd("airport-transfer", city);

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
        <CityServiceLocal city={city} service="airport_transfer" />
        <About
          title={elements.About.title}
          paragraph={elements.About.paragraph}
        />
        <SafetyService
          title={elements.Safety.title}
          paragraph={elements.Safety.paragraph}
        />
        <Fleet />
        <TransferRules />

        <section className={styles.complementarySingleCardContainer}>
          <ComplementaryCard
            image={"/pages-services/airport-transfer/europe-icon.svg"}
            width={138}
            height={173}
            alt={elements.Europe.alt}
            title={elements.Europe.title}
            paragraph={elements.Europe.paragraph}
            marginTop={"200px"}
            marginBottom={"200px"}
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
