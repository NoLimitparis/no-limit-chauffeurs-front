import { alternatesFor, ogBase } from "@/app/lib/i18n/alternates";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { ddayTourJsonLd } from "@/app/lib/structured-data/pages/dday";
import { url } from "@/app/lib/structured-data/site";
import Hero from "@/app/components/b2b-pages/hero/Hero";
import Complementary from "@/app/components/b2b-pages/complementary/Complementary";
import Fleet from "@/app/components/fleet/Fleet";
import { DdayBackground } from "@/app/components/dday-pages/ResponsiveArt";
import GlassSection from "@/app/components/dday-pages/GlassSection";
import Includes from "@/app/components/dday-pages/Includes";
import Safety from "@/app/components/dday-pages/Safety";
import SplitSection from "@/app/components/dday-pages/SplitSection";
import styles from "@/app/components/dday-pages/dday.module.css";
import { getTraduction } from "@/app/lib/dday/american-cemetery-normandy/copywriting-american-cemetery-normandy";
import { getLocale, getTranslations } from "next-intl/server";
import TourPricing from "@/app/components/tours/TourPricing";

export const revalidate = 3600;

export const generateMetadata = async () => {
  const t = await getTranslations("Dday.AmericanCemeteryNormandy");
  const locale = await getLocale();
  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,
    alternates: {
      ...alternatesFor(url(`/${locale}/dday/american-cemetery-normandy`), locale),
    },
    openGraph: {
      ...ogBase(await getLocale()),
      title,
      description,
      images: [url("/dday/4097e.webp")],
    },
  };
};

export default async function AmericanCemeteryNormandyPage() {
  const t = await getTranslations("Dday.AmericanCemeteryNormandy");
  const traduction = getTraduction(t);
  const jsonLd = await ddayTourJsonLd("american-cemetery-normandy");

  return (
    <>
      <JsonLd data={jsonLd} />
      <main className={styles.tour}>
        <Hero
          variant="dday"
          title={traduction.Hero.title}
          paragraph={traduction.Hero.paragraph}
          beforeCta={traduction.Hero.beforeCta}
          cta={traduction.Hero.cta}
          backgroundContent={
            <DdayBackground
              hero
              desktop="/dday/4097e.webp"
            />
          }
        />

        <GlassSection
          title={traduction.VisitingHours.title}
          paragraph={traduction.VisitingHours.paragraph}
          titleWidth={794}
          desktop="/dday/fc846.png"
          fade
          dark
        />

        <SplitSection
          title={traduction.MemorialAndGraves.title}
          paragraph={traduction.MemorialAndGraves.paragraph}
          desktop="/dday/f72f8.png"
          border="/dday/80551.svg"
        />

        <SplitSection
          title={traduction.CemeteryEtiquette.title}
          paragraph={traduction.CemeteryEtiquette.paragraph}
          italic={false}
          titleSize={40}
          desktop={{
            file: "/dday/cf288.png",
            style: { width: "153.8%", height: "99.94%", left: "-2.14%" },
          }}
          border="/dday/fe4c5.svg"
          reverse
        />

        <Includes
          title={traduction.Includes.title}
          paragraph={traduction.Includes.paragraph}
          travelTitle={traduction.Travel.title}
          travelParagraph={traduction.Travel.paragraph}
          desktop={{
            file: "/dday/300e9.png",
            style: { width: "125.29%", height: "110.31%", left: "-1.95%", top: "-66.32%", transform: "scaleX(-1) scaleY(-1)" },
          }}
          mobileInfinity="/dday/7dc77.svg"
        />

        <Safety
          title={traduction.Safety.title}
          paragraph={traduction.Safety.paragraph}
          desktop={{
            file: "/dday/e5d54-plaque.png",
            style: { width: "159.06%", height: "102.56%", left: "-18.3%", top: "-0.05%" },
          }}
          border="/dday/03eb1.svg"
          wave="/dday/865be.svg"
          mobileWave="/dday/0d553.svg"
        />

        <TourPricing slug="american-cemetery-normandy" />


        <Fleet variant="dday" />

        <Complementary
          variant="dday"
          title1={traduction.Complementary.title1}
          paragraph1={traduction.Complementary.paragraph1}
          image1="/dday/78a6b.png"
          width1={215}
          height1={150}
          alt1=""
          title2={traduction.Complementary.title2}
          paragraph2={traduction.Complementary.paragraph2}
          image2="/dday/71112.png"
          width2={169}
          height2={150}
          alt2=""
          button={traduction.Complementary.cta}
          link="/contact"
        />
      </main>
    </>
  );
}
