import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import Argument from "@/app/components/services-page/Argument";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import Hero from "@/app/components/services-page/Hero";
import SafetyService from "@/app/components/services-page/SafetyService";
import SubHero from "@/app/components/services-page/SubHero";
import { getElements } from "@/app/lib/wedding-chauffeur/copywriting-wedding-chauffeur";
import { getLocale, getTranslations } from "next-intl/server";
import styles from "@/app/styles/services-page/wedding-chauffeur.module.css";
import { Noto_Serif_Display } from "next/font/google";
import { WeddingChauffeur } from "@/app/lib/services-list-breadcrumb/servicesList";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { generateBreadCrumbService } from "@/app/lib/schemas/services-pages/serviceBreadCrumb";
import { WeddingChauffeurSchema } from "@/app/lib/schemas/services-pages/wedding-chauffeur/WeddingChauffeur";

export const revalidate = 3600;

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
});

export const generateMetadata = async () => {
  const t = await getTranslations("Services.Wedding-chauffeur.metadata");
  const locale = await getLocale();

  return {
    title: t("metatitle"),
    description: t("metadescription"),

    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/services/wedding-chauffeur`,
    },
  };
};

export default async function WeddingChauffeurPage() {
  const t = await getTranslations("Services.Wedding-chauffeur");

  const elements = getElements(t);

  const BreadcrumbService = await generateBreadCrumbService(WeddingChauffeur);
  const dataJsonLd = await WeddingChauffeurSchema();

  return (
    <>
      <JsonLd data={dataJsonLd} />
      <JsonLd data={BreadcrumbService} />
      <main>
        <Hero
          title={elements.Hero.title}
          background={"/pages-services/wedding-chauffeur/hero-bg.avif"}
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
