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
import { getTraduction } from "@/app/lib/dday/private-normandy-tours/copywriting-private-normandy-tours";
import { getLocale, getTranslations } from "next-intl/server";
import TourPricing from "@/app/components/tours/TourPricing";

export const revalidate = 3600;

export const generateMetadata = async () => {
  const t = await getTranslations("Dday.PrivateNormandyTours");
  const locale = await getLocale();
  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,
    alternates: {
      ...alternatesFor(url(`/${locale}/dday/private-normandy-tours`), locale),
    },
    openGraph: {
      ...ogBase(await getLocale()),
      title,
      description,
      images: [url("/dday/private-normandy-tours.png")],
    },
  };
};

export default async function PrivateNormandyToursPage() {
  const t = await getTranslations("Dday.PrivateNormandyTours");
  const traduction = getTraduction(t);
  const jsonLd = await ddayTourJsonLd("private-normandy-tours");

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
              desktop="/dday/private-normandy-tours.png"
              mobile={{
                file: "/dday/private-normandy-tours.png",
                style: { width: "100%", height: "55%", left: 0, top: 0, objectFit: "cover", objectPosition: "55% 40%" },
              }}
            />
          }
        />

        <GlassSection
          title={traduction.BespokeItinerary.title}
          paragraph={traduction.BespokeItinerary.paragraph}
          desktop="/dday/519bc.png"
          mobile={[
            {
              file: "/dday/fc846.png",
              style: { width: "100%", height: "100%", left: 0, top: 0, objectFit: "cover" },
            },
            {
              file: "/dday/519bc.png",
              style: { width: "100%", height: "100%", left: 0, top: 0, objectFit: "cover" },
            },
          ]}
          fade
        />

        <SplitSection
          title={traduction.PrivateOrGroupTours.title}
          paragraph={traduction.PrivateOrGroupTours.paragraph}
          desktop="/dday/a67f7.png"
          border="/dday/40c0b.svg"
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
          infinity="/dday/44898.svg"
          travelTitleWidth={null}
        />

        <Safety
          title={traduction.Safety.title}
          paragraph={traduction.Safety.paragraph}
          desktop={{
            file: "/dday/e5d54-plaque.png",
            style: { width: "159.06%", height: "102.56%", left: "-18.3%", top: "-0.05%" },
          }}
          border="/dday/71d8c.svg"
          wave="/dday/865be.svg"
          mobileWave="/dday/488c3.svg"
          titleWidth={null}
        />

        <TourPricing slug="private-normandy-tours" />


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
