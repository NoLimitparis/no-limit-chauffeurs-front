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
import { getElements } from "@/app/lib/luxury-vtc/copywriting-luxury-vtc-city";
import { getLocale, getTranslations } from "next-intl/server";
import styles from "@/app/styles/services-page/luxury-vtc.module.css";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import Argument from "@/app/components/services-page/Argument";
import { notoSerifDisplay600ItalicPreload as noto } from "@/app/fonts/heading";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

export const revalidate = 3600;

export const generateMetadata = async ({ params }) => {
  const t = await getTranslations("Services.LuxuryVtc");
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
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/${city.country.slug}/${city.slug}/services/luxury-vtc`, locale),
    },
  };
};

export default async function LuxuryVtcCityPage({ params }) {
  const t = await getTranslations("Services.LuxuryVtc");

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

  const elements = getElements(city, t);
  const jsonLd = await cityServiceJsonLd("luxury-vtc", city);

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <Hero
          title={elements.Hero.title}
          background={"/pages-services/luxury-vtc/hero-bg-plaque.avif"}
        />
        <SubHero
          title={elements.subHero.title}
          paragraph={elements.subHero.paragraph}
        />
        <CityServiceLocal city={city} service="luxury_vtc" />
        <About
          title={elements.About.title}
          paragraph={elements.About.paragraph}
        />
        <SafetyService
          title={elements.Safety.title}
          paragraph={elements.Safety.paragraph}
        />
        <Fleet />
        <section className={styles.complementaryContainer}>
          <ComplementaryCard
            image={"/pages-services/luxury-vtc/limousine-with-chauffeur.svg"}
            width={255}
            height={173}
            alt={elements.Complementary.Limousine.alt}
            title={elements.Complementary.Limousine.title}
            paragraph={elements.Complementary.Limousine.paragraph}
            maxWidth={750}
          />
          <ComplementaryCard
            image={"/arguments/icon-complementary-services.svg"}
            width={161}
            height={173}
            alt={elements.Complementary.ComplementaryServices.alt}
            title={elements.Complementary.ComplementaryServices.title}
            paragraph={elements.Complementary.ComplementaryServices.paragraph}
            maxWidth={750}
          />
        </section>
        <section className={styles.complementaryContainer}>
          <ComplementaryCard
            image={"/pages-services/luxury-vtc/limousine-question.svg"}
            width={243}
            height={151}
            alt={elements.HowToBook.Limousine.alt}
            title={elements.HowToBook.Limousine.title}
            paragraph={elements.HowToBook.Limousine.paragraph}
            maxWidth={750}
          />
          <ComplementaryCard
            image={"/pages-services/luxury-vtc/book-limousine.svg"}
            width={213}
            height={150}
            alt={elements.HowToBook.HowTo.alt}
            title={elements.HowToBook.HowTo.title}
            paragraph={elements.HowToBook.HowTo.paragraph}
            maxWidth={750}
            button={elements.HowToBook.HowTo.button}
            link={"/contact"}
          />
        </section>
        <section className={styles.faqContainer}>
          <h2 className={noto.className}>{t("Faq.title")}</h2>
          <div className={styles.separator} />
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
            <Argument
              title={elements.Faq.Question4.title}
              paragraph={elements.Faq.Question4.paragraph}
            />
          </div>
        </section>
      </main>
    </>
  );
}
