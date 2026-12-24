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
import { getTraduction } from "@/app/lib/dday/normandy-dday-tours/copywriting-normandy-dday-tours";
import { getLocale, getTranslations } from "next-intl/server";
import TourPricing from "@/app/components/tours/TourPricing";

export const revalidate = 3600;

export const generateMetadata = async () => {
  const t = await getTranslations("Dday.NormandyDdayTours");
  const locale = await getLocale();
  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,
    alternates: {
      ...alternatesFor(url(`/${locale}/dday/normandy-dday-tours`), locale),
    },
    openGraph: {
      ...ogBase(await getLocale()),
      title,
      description,
      images: [url("/dday/4886f.png")],
    },
  };
};

export default async function NormandyDdayToursPage() {
  const t = await getTranslations("Dday.NormandyDdayTours");
  const traduction = getTraduction(t);
  const jsonLd = await ddayTourJsonLd("normandy-dday-tours");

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
              desktop="/dday/4886f.png"
              mobile={{
                file: "/dday/4886f.png",
                style: { width: "357.89%", height: "78.61%", left: "-47.02%" },
              }}
            />
          }
        />

        <GlassSection
          title={traduction.LandingBeaches.title}
          paragraph={traduction.LandingBeaches.paragraph}
          desktop={{
            file: "/dday/300e9.png",
            style: { width: "118.33%", height: "104.19%", left: "0.6899999999999977%", top: "-40.32%", transform: "scaleX(-1) scaleY(-1)" },
          }}
          mobile={{
            file: "/dday/300e9.png",
            style: { width: "8528002601.67%", height: "1139318527.02%", left: "-1408592165.5600004%", top: "-1027887961.38%", transform: "scaleX(-1) scaleY(-1)" },
          }}
          fade
        />

        <SplitSection
          title={traduction.AmericanCemeteryAndAirborneTrail.title}
          paragraph={traduction.AmericanCemeteryAndAirborneTrail.paragraph}
          italic={false}
          titleSize={40}
          desktop={{
            file: "/dday/831c1.png",
            style: { width: "172.91%", height: "111.49%", left: "-36.46%" },
          }}
          border="/dday/662e0.svg"
          mobileBorder="/dday/cbba2.svg"
        />

        <GlassSection
          title={traduction.PrivateChauffeur.title}
          paragraph={traduction.PrivateChauffeur.paragraph}
          desktop={[
            {
              file: "/dday/c3832.png",
              style: { width: "100%", height: "100%", left: 0, top: 0, objectFit: "cover" },
            },
            {
              file: "/dday/82d20.png",
              style: { width: "110.16%", height: "149.05%", left: "-1.62%", top: "-7.58%" },
            },
          ]}
          mobile={{
            file: "/dday/82d20.png",
            style: { width: "449.03%", left: "-186.7%" },
          }}
          dark
        />

        <SplitSection
          title={traduction.FlexibleDepartures.title}
          paragraph={traduction.FlexibleDepartures.paragraph}
          italic={false}
          titleSize={40}
          desktop="/dday/bb3a7.png"
          map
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
        />

        <Safety
          title={traduction.Safety.title}
          paragraph={traduction.Safety.paragraph}
          desktop={{
            file: "/dday/e5d54-plaque.png",
            style: { width: "159.06%", height: "102.56%", left: "-18.3%", top: "-0.05%" },
          }}
          border="/dday/e88e5.svg"
          mobileBorder="/dday/71d8c.svg"
          wave="/dday/4b0e2.svg"
          mobileWave="/dday/0d553.svg"
        />

        <TourPricing slug="normandy-dday-tours" />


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
