import CityServiceLocal from "@/app/components/city-local/CityServiceLocal";
import { alternatesFor } from "@/app/lib/i18n/alternates";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { cityServiceJsonLd } from "@/app/lib/structured-data/pages/services";
import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import Argument from "@/app/components/services-page/Argument";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import Hero from "@/app/components/services-page/Hero";
import SafetyService from "@/app/components/services-page/SafetyService";
import SubHero from "@/app/components/services-page/SubHero";
import { getElements } from "@/app/lib/wedding-chauffeur/copywriting-wedding-chauffeur-city";
import { getLocale, getTranslations } from "next-intl/server";
import styles from "@/app/styles/services-page/wedding-chauffeur.module.css";
import { notoSerifDisplay600ItalicPreload as noto } from "@/app/fonts/heading";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

export const revalidate = 3600;

export const generateMetadata = async ({ params }) => {
  const locale = await getLocale();
  const p = await params;
  const t = await getTranslations("Services.Wedding-chauffeur.metadata");

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?filters[slug][$eq]=${p.city}&locale=${strapiLocale(locale)}&populate=*`,
    { next: { revalidate: 3600 } },
  );
  const data = await res.json();
  const city = data.data[0];

  return {
    title: t.rich("metatitle_city", {
      cityName: city.nom_ville,
    }),

    description: t.rich("metadescription_city", {
      cityName: city.nom_ville,
    }),

    alternates: {
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/${city.country.slug}/${city.slug}/services/wedding-chauffeur`, locale),
    },
  };
};

export default async function WeddingChauffeurCityPage({ params }) {
  const t = await getTranslations("Services.Wedding-chauffeur");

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
  const jsonLd = await cityServiceJsonLd("wedding-chauffeur", city);

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <Hero
          title={elements.Hero.title}
          background={"/pages-services/wedding-chauffeur/hero-bg.avif"}
        />
        <SubHero
          title={elements.subHero.title}
          paragraph={elements.subHero.paragraph}
        />
        <CityServiceLocal city={city} service="wedding_chauffeur" />
        <About
          title={elements.About.title}
          paragraph={elements.About.paragraph}
        />
        <SafetyService
          title={elements.Safety.title}
          paragraph={elements.Safety.paragraph}
        />
        <Fleet />
        <section className={styles.complementaryServicesContainer}>
          <ComplementaryCard
            image={"/pages-services/wedding-chauffeur/icon-wedding.svg"}
            width={137}
            height={126}
            alt={elements.Options.alt}
            title={elements.Options.title}
            paragraph={elements.Options.paragraph}
            maxWidth={"715px"}
          />
          <div className={styles.argumentsContainer}>
            <Argument
              title={elements.Options.BridalCar.title}
              paragraph={elements.Options.BridalCar.paragraph}
            />
            <Argument
              title={elements.Options.ShuttleService.title}
              paragraph={elements.Options.ShuttleService.paragraph}
            />
            <Argument
              title={elements.Options.PhotoShoot.title}
              paragraph={elements.Options.PhotoShoot.paragraph}
            />
          </div>
        </section>
        <section className={styles.why}>
          <ComplementaryCard
            image={"/arguments/icon-complementary-services.svg"}
            width={140}
            height={150}
            alt={elements.Why.PremiumAddons.alt}
            title={elements.Why.PremiumAddons.title}
            paragraph={elements.Why.PremiumAddons.paragraph}
            maxWidth={"715px"}
          />
          <ComplementaryCard
            image={
              "/pages-services/wedding-chauffeur/icon-limousine-wedding-chauffeur.svg"
            }
            width={213}
            height={150}
            alt={elements.Why.WhyChoose.alt}
            title={elements.Why.WhyChoose.title}
            paragraph={elements.Why.WhyChoose.paragraph}
            maxWidth={"715px"}
          />
        </section>
        <section className={styles.howTo}>
          <ComplementaryCard
            image={"/pages-services/wedding-chauffeur/icon-booking.svg"}
            width={213}
            height={150}
            alt={elements.HowTo.alt}
            title={elements.HowTo.title}
            paragraph={elements.HowTo.paragraph}
            maxWidth={"715px"}
            button={elements.HowTo.button}
            link={"/contact"}
          />
        </section>
        <section className={styles.faqContainer}>
          <h2 className={noto.className}>{elements.Faq.title}</h2>
          <span className={styles.separator} />
          <div className={styles.faq}>
            <Argument
              title={elements.Faq.Question1.title}
              paragraph={elements.Faq.Question1.paragraph}
              maxWidth={"520px"}
            />
            <Argument
              title={elements.Faq.Question2.title}
              paragraph={elements.Faq.Question2.paragraph}
              maxWidth={"520px"}
            />
            <Argument
              title={elements.Faq.Question3.title}
              paragraph={elements.Faq.Question3.paragraph}
              maxWidth={"520px"}
            />
            <Argument
              title={elements.Faq.Question4.title}
              paragraph={elements.Faq.Question4.paragraph}
              maxWidth={"520px"}
            />
          </div>
        </section>
      </main>
    </>
  );
}
