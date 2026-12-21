import CityServiceLocal from "@/app/components/city-local/CityServiceLocal";
import { alternatesFor } from "@/app/lib/i18n/alternates";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { cityServiceJsonLd } from "@/app/lib/structured-data/pages/services";
import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import Hero from "@/app/components/services-page/Hero";
import SafetyService from "@/app/components/services-page/SafetyService";
import SubHero from "@/app/components/services-page/SubHero";
import { getElements } from "@/app/lib/hourly-chauffeur/copywriting-hourly-chauffeur-city";
import { getLocale, getTranslations } from "next-intl/server";
import styles from "@/app/styles/services-page/hourly-chauffeur.module.css";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import { notoSerifDisplay600ItalicPreload as noto } from "@/app/fonts/heading";
import Argument from "@/app/components/services-page/Argument";
import HourlyCalculator from "@/app/components/pricing/HourlyCalculator";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

// Cities whose hourly page shows the price calculator (Strapi slug → city name in rates.js).
// Paris first, then every French city of the price grid (Yann, 20/12/2026).
const CALCULATOR_CITIES = {
  "city-paris": "Paris",
  "city-cannes": "Cannes",
  "city-monaco": "Monaco",
  "city-saint-tropez": "Saint-Tropez",
  "city-bordeaux": "Bordeaux",
  "city-courchevel": "Courchevel",
  "city-megeve": "Megève",
};

export const revalidate = 3600;

export const generateMetadata = async ({ params }) => {
  const t = await getTranslations("Services.Hourly_Chauffeur");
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
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/${city.country.slug}/${city.slug}/services/hourly-chauffeur`, locale),
    },
  };
};

export default async function HourlyChauffeurCityPage({ params }) {
  const t = await getTranslations("Services.Hourly_Chauffeur");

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
  const jsonLd = await cityServiceJsonLd("hourly-chauffeur", city);

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <Hero
          title={elements.Hero.title}
          background={"/pages-services/hourly-chauffeur/hero-bg.avif"}
        />
        <SubHero
          title={elements.SubHero.title1}
          paragraph={elements.SubHero.paragraph1}
          optionalParagraph={elements.SubHero.paragraph2}
          optionalTitle={elements.SubHero.title2}
          maxWidth={"750px"}
        />
        <CityServiceLocal city={city} service="hourly_chauffeur" />
        <About
          title={elements.About.title}
          paragraph={elements.About.paragraph}
        />
        <SafetyService
          title={elements.Safety.title}
          paragraph={elements.Safety.paragraph}
          optionalTitle={elements.Safety.optionalTitle}
          optionalParagraph={elements.Safety.optionalParagraph}
        />
        <Fleet />
        {CALCULATOR_CITIES[city.slug] && <HourlyCalculator cityName={CALCULATOR_CITIES[city.slug]} />}
        <section className={styles.complementaryContainer}>
          <ComplementaryCard
            image={"/arguments/icon-complementary-services.svg"}
            width={140}
            height={150}
            alt={elements.Complementary.alt}
            title={elements.Complementary.title}
            paragraph={elements.Complementary.paragraph}
            maxWidth={"715px"}
            marginTop={"200px"}
          />
        </section>
        <section className={styles.whoIsContainer}>
          <h2 className={noto.className}>{elements.WhoIs.title}</h2>
          <span className={styles.separator} />
          <div className={styles.WhoIs}>
            <Argument
              title={elements.WhoIs.Argument1.title}
              paragraph={elements.WhoIs.Argument1.paragraph}
            />
            <Argument
              title={elements.WhoIs.Argument2.title}
              paragraph={elements.WhoIs.Argument2.paragraph}
            />
            <Argument
              title={elements.WhoIs.Argument3.title}
              paragraph={elements.WhoIs.Argument3.paragraph}
            />
            <Argument
              title={elements.WhoIs.Argument4.title}
              paragraph={elements.WhoIs.Argument4.paragraph}
            />
          </div>
        </section>
        <section className={styles.howTo}>
          <ComplementaryCard
            image={"/pages-services/hourly-chauffeur/book-hourly-chauffeur.svg"}
            width={213}
            height={150}
            alt={elements.HowTo.alt}
            title={elements.HowTo.title}
            paragraph={elements.HowTo.paragraph}
            button={elements.HowTo.button}
            link={"/contact"}
            maxWidth={"715px"}
          />
        </section>
        <section className={styles.faqContainer}>
          <h2 className={noto.className}>{elements.Faq.title}</h2>
          <span className={styles.separator} />
          <div className={styles.faq}>
            <Argument
              title={elements.Faq.Question1.title}
              paragraph={elements.Faq.Question1.paragraph}
            />
            <Argument
              title={elements.Faq.Question2.title}
              paragraph={elements.Faq.Question2.paragraph}
            />
            <Argument
              title={elements.Faq.Question3.title}
              paragraph={elements.Faq.Question3.paragraph}
            />
          </div>
        </section>
      </main>
    </>
  );
}
