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
import { Noto_Serif_Display } from "next/font/google";
import { generateBreadCrumbServiceCity } from "@/app/lib/schemas/services-pages/serviceBreadCrumbCity";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { LimousineService } from "@/app/lib/services-list-breadcrumb/servicesList";

export const revalidate = 3600;

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
});

export const generateMetadata = async ({ params }) => {
  const t = await getTranslations("Services.LuxuryVtc");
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
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/${city.country.slug}/${city.slug}/services/luxury-vtc`,
    },
  };
};

export default async function LuxuryVtcCityPage({ params }) {
  const t = await getTranslations("Services.LuxuryVtc");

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

  const elements = getElements(city, t);

  const breadCrumb = await generateBreadCrumbServiceCity(
    city,
    LimousineService,
  );

  return (
    <>
      <JsonLd data={breadCrumb} />
      <main>
        <Hero
          title={elements.Hero.title}
          background={"/pages-services/luxury-vtc/hero-bg.avif"}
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
