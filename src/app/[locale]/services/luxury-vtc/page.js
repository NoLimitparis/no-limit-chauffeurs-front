import { alternatesFor } from "@/app/lib/i18n/alternates";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { serviceJsonLd } from "@/app/lib/structured-data/pages/services";
import TripCalculator from "@/app/components/pricing/TripCalculator";
import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import Hero from "@/app/components/services-page/Hero";
import SafetyService from "@/app/components/services-page/SafetyService";
import SubHero from "@/app/components/services-page/SubHero";
import { getElements } from "@/app/lib/luxury-vtc/copywriting-luxury-vtc";
import { getLocale, getTranslations } from "next-intl/server";
import styles from "@/app/styles/services-page/luxury-vtc.module.css";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import Argument from "@/app/components/services-page/Argument";
import { notoSerifDisplay600ItalicPreload as noto } from "@/app/fonts/heading";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("Services.LuxuryVtc");
  const locale = await getLocale();

  return {
    title: t("metadata.metatitle"),
    description: t("metadata.metadescription"),

    alternates: {
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/services/luxury-vtc`, locale),
    },
  };
}

export default async function LuxuryVtcPage() {
  const t = await getTranslations("Services.LuxuryVtc");
  const elements = getElements(t);
  const jsonLd = await serviceJsonLd("luxury-vtc");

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
        <About
          title={elements.About.title}
          paragraph={elements.About.paragraph}
        />
        <SafetyService
          title={elements.Safety.title}
          paragraph={elements.Safety.paragraph}
        />
        <Fleet />
        {/* Price of a trip from address to address, right under the fleet (Yann, 22/12/2026). */}
        <TripCalculator />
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
