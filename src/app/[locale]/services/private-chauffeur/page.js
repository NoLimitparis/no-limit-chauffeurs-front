import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import Hero from "@/app/components/services-page/Hero";
import SubHero from "@/app/components/services-page/SubHero";
import { getElements } from "@/app/lib/private-chauffeur/copywriting-private-chauffeur";
import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/services-page/private-chauffeur.module.css";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import { getLocale } from "next-intl/server";
import SafetyService from "@/app/components/services-page/SafetyService";
import { generateBreadCrumbService } from "@/app/lib/schemas/services-pages/serviceBreadCrumb";
import { PrivateChauffeur } from "@/app/lib/services-list-breadcrumb/servicesList";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { PrivateChauffeurSchema } from "@/app/lib/schemas/services-pages/private-chauffeur/PrivateChauffeur";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("Services.Private-chauffeur");
  const locale = await getLocale();

  return {
    title: t("metadata.metatitle"),
    description: t("metadata.metadescription"),

    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/services/private-chauffeur`,
    },
  };
}

export default async function PrivateChauffeurPage() {
  const t = await getTranslations("Services.Private-chauffeur");
  const locale = await getLocale();

  const elements = getElements(t, locale);

  const BreadcrumbService = await generateBreadCrumbService(PrivateChauffeur);
  const dataJsonLd = await PrivateChauffeurSchema();

  return (
    <>
      <JsonLd data={dataJsonLd} />
      <JsonLd data={BreadcrumbService} />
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
