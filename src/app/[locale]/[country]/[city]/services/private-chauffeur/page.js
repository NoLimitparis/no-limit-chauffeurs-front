import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import Hero from "@/app/components/services-page/Hero";
import SubHero from "@/app/components/services-page/SubHero";
import { getElements } from "@/app/lib/private-chauffeur/copywriting-private-chauffeur-city";
import { getLocale, getTranslations } from "next-intl/server";
import styles from "@/app/styles/services-page/private-chauffeur.module.css";
import SafetyService from "@/app/components/services-page/SafetyService";
import { generateBreadCrumbServiceCity } from "@/app/lib/schemas/services-pages/serviceBreadCrumbCity";
import { PrivateChauffeur } from "@/app/lib/services-list-breadcrumb/servicesList";
import JsonLd from "@/app/components/JsonLd/JsonLd";

export const revalidate = 3600;

export const generateMetadata = async ({ params }) => {
  const t = await getTranslations("Services.Private-chauffeur");
  const locale = await getLocale();

  const p = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?filters[slug][$eq]=${p.city}&locale=${locale}&populate=*`,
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
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/${city.country.slug}/${city.slug}/services/private-chauffeur`,
    },
  };
};

export default async function PrivateChauffeurServiceCityPage({ params }) {
  const t = await getTranslations("Services.Private-chauffeur");

  const locale = await getLocale();

  const p = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?filters[slug][$eq]=${p.city}&locale=${locale}&populate=*`,
  );

  const data = await res.json();

  const city = data.data[0];

  if (!city) {
    notFound();
  }

  const elements = getElements(t, city, locale);

  const breadCrumb = await generateBreadCrumbServiceCity(
    city,
    PrivateChauffeur,
  );

  return (
    <>
      <JsonLd data={breadCrumb} />
      <main>
        <Hero
          title={elements.Hero.title}
          background={"/pages-services/private-chauffeur/hero-bg.avif"}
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
            button={"Request your personalized quote"}
            link={"/contact"}
            marginBottom={"200px"}
          />
        </section>
      </main>
    </>
  );
}
