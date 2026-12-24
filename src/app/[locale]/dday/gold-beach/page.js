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
import styles from "@/app/components/dday-pages/dday.module.css";
import { getTraduction } from "@/app/lib/dday/gold-beach/copywriting-gold-beach";
import { getLocale, getTranslations } from "next-intl/server";
import TourPricing from "@/app/components/tours/TourPricing";

export const revalidate = 3600;

export const generateMetadata = async () => {
  const t = await getTranslations("Dday.GoldBeach");
  const locale = await getLocale();
  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,
    alternates: {
      ...alternatesFor(url(`/${locale}/dday/gold-beach`), locale),
    },
    openGraph: {
      ...ogBase(await getLocale()),
      title,
      description,
      images: [url("/dday/0fc96.png")],
    },
  };
};

export default async function GoldBeachPage() {
  const t = await getTranslations("Dday.GoldBeach");
  const traduction = getTraduction(t);
  const jsonLd = await ddayTourJsonLd("gold-beach");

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
              desktop={[
                {
                  file: "/dday/b3677.png",
                  style: { width: "100%", height: "100%", left: 0, top: 0, objectFit: "cover" },
                },
                {
                  file: "/dday/0fc96.png",
                  style: { width: "100%", height: "100%", left: 0, top: 0, objectFit: "cover" },
                },
              ]}
              mobile="/dday/0fc96.png"
            />
          }
        />

        <GlassSection
          title={traduction.Arromanches.title}
          paragraph={traduction.Arromanches.paragraph}
          titleWidth={794}
          desktop={[
            {
              file: "/dday/0fc96.png",
              style: { width: "100%", height: "100%", left: 0, top: 0, objectFit: "cover" },
            },
            {
              file: "/dday/b3677.png",
              style: { width: "100%", height: "100%", left: 0, top: 0, objectFit: "cover" },
            },
          ]}
          mobile="/dday/b3677.png"
          fade
          dark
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
        />

        <Safety
          title={traduction.Safety.title}
          paragraph={traduction.Safety.paragraph}
          desktop={{
            file: "/dday/e5d54-plaque.png",
            style: { width: "159.06%", height: "102.56%", left: "-18.3%", top: "-0.05%" },
          }}
          border="/dday/099be.svg"
          mobileBorder="/dday/71d8c.svg"
          wave="/dday/865be.svg"
          mobileWave="/dday/0d553.svg"
        />

        <TourPricing slug="gold-beach" />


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
