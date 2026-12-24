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
import TextSection from "@/app/components/dday-pages/TextSection";
import styles from "@/app/components/dday-pages/dday.module.css";
import { getTraduction } from "@/app/lib/dday/omaha-beach/copywriting-omaha-beach";
import { getLocale, getTranslations } from "next-intl/server";
import TourPricing from "@/app/components/tours/TourPricing";

export const revalidate = 3600;

export const generateMetadata = async () => {
  const t = await getTranslations("Dday.OmahaBeach");
  const locale = await getLocale();
  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,
    alternates: {
      ...alternatesFor(url(`/${locale}/dday/omaha-beach`), locale),
    },
    openGraph: {
      ...ogBase(await getLocale()),
      title,
      description,
      images: [url("/dday/38fef.png")],
    },
  };
};

export default async function OmahaBeachPage() {
  const t = await getTranslations("Dday.OmahaBeach");
  const traduction = getTraduction(t);
  const jsonLd = await ddayTourJsonLd("omaha-beach");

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
              desktop="/dday/38fef.png"
              mobile={[
                {
                  file: "/dday/4097e.webp",
                  style: { width: "316.54%", height: "69.53%", left: "-111.08%" },
                },
                {
                  file: "/dday/38fef.png",
                  style: { width: "100%", height: "100%", left: 0, top: 0, objectFit: "cover" },
                },
              ]}
            />
          }
        />

        <GlassSection
          title={traduction.BeachAndBluffs.title}
          paragraph={traduction.BeachAndBluffs.paragraph}
          titleWidth={794}
          desktop="/dday/cf922-plaque.png"
          mobile={[
            {
              file: "/dday/fc846.png",
              style: { width: "100%", height: "100%", left: 0, top: 0, objectFit: "cover" },
            },
            {
              file: "/dday/cf922-plaque.png",
              style: { width: "561.62%", left: "-461.54%" },
            },
          ]}
          fade
          dark
        />

        <SplitSection
          title={traduction.CemeteryAndMuseum.title}
          paragraph={traduction.CemeteryAndMuseum.paragraph}
          desktop={{
            file: "/dday/2b348.png",
            style: { width: "108.2%", left: "0.01%" },
          }}
          border="/dday/fe4c5.svg"
          mobileBorder="/dday/40c0b.svg"
        />

        <TextSection
          title={traduction.VisitDuration.title}
          paragraph={traduction.VisitDuration.paragraph}
          icon="/dday/1a0bd.svg"
          mobileIcon="/dday/78b8e.svg"
        />

        <GlassSection
          title={traduction.PrivateOrSmallGroupTours.title}
          paragraph={traduction.PrivateOrSmallGroupTours.paragraph}
          desktop={{
            file: "/dday/959c6-plaque.png",
            style: { width: "115.16%", height: "155.81%", top: "-42.18%" },
          }}
          mobile="/dday/959c6-plaque.png"
          align="left"
          dark
          separatePhoto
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
          border="/dday/03eb1.svg"
          mobileBorder="/dday/71d8c.svg"
          wave="/dday/865be.svg"
          mobileWave="/dday/0d553.svg"
        />

        <TourPricing slug="omaha-beach" />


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
