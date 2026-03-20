import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import Hero from "@/app/components/services-page/Hero";
import SafetyService from "@/app/components/services-page/SafetyService";
import SubHero from "@/app/components/services-page/SubHero";
import { getElements } from "@/app/lib/hourly-chauffeur/copywriting-hourly-chauffeur";
import { getLocale, getTranslations } from "next-intl/server";
import styles from "@/app/styles/services-page/hourly-chauffeur.module.css";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import { Noto_Serif_Display } from "next/font/google";
import Argument from "@/app/components/services-page/Argument";
import { generateBreadCrumbService } from "@/app/lib/schemas/services-pages/serviceBreadCrumb";
import { HourlyChauffeur } from "@/app/lib/services-list-breadcrumb/servicesList";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { HourlyChauffeurSchema } from "@/app/lib/schemas/services-pages/hourly-chauffeur/HourlyChauffeurSchema";
import { HourlyChauffeurFaqSchema } from "@/app/lib/schemas/services-pages/hourly-chauffeur/HourlyChauffeurFaqSchema";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("Services.Hourly_Chauffeur");
  const locale = await getLocale();

  return {
    title: t("metadata.metatitle"),
    description: t("metadata.metadescription"),

    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/services/hourly-chauffeur`,
    },
  };
}

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
});

export default async function HourlyChauffeurPage() {
  const t = await getTranslations("Services.Hourly_Chauffeur");
  const elements = getElements(t);

  const BreadcrumbService = await generateBreadCrumbService(HourlyChauffeur);
  const dataJsonLd = await HourlyChauffeurSchema();

  return (
    <>
      <JsonLd data={dataJsonLd} />
      <JsonLd data={BreadcrumbService} />
      <JsonLd data={HourlyChauffeurFaqSchema} />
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
