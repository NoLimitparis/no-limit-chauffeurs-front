import CityServiceLocal from "@/app/components/city-local/CityServiceLocal";
import { alternatesFor } from "@/app/lib/i18n/alternates";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { cityServiceJsonLd } from "@/app/lib/structured-data/pages/services";
import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import Hero from "@/app/components/services-page/Hero";
import SubHero from "@/app/components/services-page/SubHero";
import { getElements } from "@/app/lib/private-chauffeur/copywriting-private-chauffeur-city";
import { getLocale, getTranslations } from "next-intl/server";
import styles from "@/app/styles/services-page/private-chauffeur.module.css";
import SafetyService from "@/app/components/services-page/SafetyService";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

export const revalidate = 3600;

export const generateMetadata = async ({ params }) => {
  const t = await getTranslations("Services.Private-chauffeur");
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
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/${city.country.slug}/${city.slug}/services/private-chauffeur`, locale),
    },
  };
};

export default async function PrivateChauffeurServiceCityPage({ params }) {
  const t = await getTranslations("Services.Private-chauffeur");
  const tc = await getTranslations("Common");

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

  const elements = getElements(t, city, locale);
  const jsonLd = await cityServiceJsonLd("private-chauffeur", city);

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <Hero
          title={elements.Hero.title}
          background={"/pages-services/private-chauffeur/hero-bg.avif"}
        />
        <SubHero
          title={elements.subHero.title}
          paragraph={elements.subHero.paragraph}
        />
        <CityServiceLocal city={city} service="private_chauffeur" />
        <About
          title={elements.About.title}
          paragraph={elements.About.paragraph}
        />
        <SafetyService
          title={elements.SafetyService.title}
          paragraph={elements.SafetyService.paragraph}
          optionalParagraph={elements.SafetyService.optionalParagraph}
          optionalTitle={elements.SafetyService.optionalTitle}
        />
        <Fleet />
        <section className={styles.destinations}>
          <ComplementaryCard
            image={"/pages-services/airport-transfer/europe-icon.svg"}
            width={138}
            height={173}
            alt={elements.Destinations.alt}
            title={elements.Destinations.title}
            paragraph={elements.Destinations.paragraph}
            maxWidth={"750px"}
          />
          <ComplementaryCard
            image={"/arguments/icon-complementary-services.svg"}
            width={138}
            height={173}
            alt={elements.Complementary.alt}
            title={elements.Complementary.title}
            paragraph={elements.Complementary.paragraph}
            maxWidth={"750px"}
          />
        </section>
        <section className={styles.booking}>
          <ComplementaryCard
            image={"/pages-services/private-chauffeur/book-icon.svg"}
            width={171}
            height={150}
            alt={elements.Booking.alt}
            title={elements.Booking.title}
            paragraph={elements.Booking.paragraph}
            maxWidth={"715px"}
            button={tc("request_quote")}
            link={"/contact"}
            marginBottom={"200px"}
          />
        </section>
      </main>
    </>
  );
}
