import { alternatesFor, ogBase } from "@/app/lib/i18n/alternates";
import { seoValues } from "@/app/lib/pricing/seo";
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
import { getTraduction } from "@/app/lib/dday/normandy-tours-from-paris/copywriting-normandy-tours-from-paris";
import { getLocale, getTranslations } from "next-intl/server";
import TourPricing from "@/app/components/tours/TourPricing";

export const revalidate = 3600;

export const generateMetadata = async () => {
  const t = await getTranslations("Dday.NormandyToursFromParis");
  const seo = seoValues(await getLocale());
  const locale = await getLocale();
  const title = t("metadata.title", seo);
  const description = t("metadata.description", seo);

  return {
    title,
    description,
    alternates: {
      ...alternatesFor(url(`/${locale}/dday/normandy-tours-from-paris`), locale),
    },
    openGraph: {
      ...ogBase(await getLocale()),
      title,
      description,
      images: [url("/dday/b1729-plaque.png")],
    },
  };
};

export default async function NormandyToursFromParisPage() {
  const t = await getTranslations("Dday.NormandyToursFromParis");
  const traduction = getTraduction(t);
  const jsonLd = await ddayTourJsonLd("normandy-tours-from-paris");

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
              desktop="/dday/b1729-plaque.png"
              mobile={[
                {
                  file: "/dday/4097e.webp",
                  style: { width: "316.54%", height: "69.53%", left: "-111.08%" },
                },
                {
                  file: "/dday/b1729-plaque.png",
                  style: { width: "451.72%", left: "-279.48%" },
                },
              ]}
            />
          }
        />

        <GlassSection
          title={traduction.ChauffeurDayTrip.title}
          paragraph={traduction.ChauffeurDayTrip.paragraph}
          titleWidth={794}
          desktop="/dday/ab3e4-plaque.png"
          mobile={{
            file: "/dday/ab3e4-plaque.png",
            style: { width: "566.25%", left: "-192.78%" },
          }}
          fade
          dark
        />

        <TextSection
          title={traduction.DdaySites.title}
          paragraph={traduction.DdaySites.paragraph}
        />

        <SplitSection
          title={traduction.OmahaAndPointeDuHoc.title}
          paragraph={traduction.OmahaAndPointeDuHoc.paragraph}
          italic={false}
          titleSize={40}
          desktop={{
            file: "/dday/4d9dd.png",
            style: { width: "153.71%", height: "99.88%", left: "-0.03%" },
          }}
          border="/dday/fe4c5.svg"
          mobileBorder="/dday/40c0b.svg"
          reverse
          compact
        />

        <SplitSection
          title={traduction.ArromanchesAndJunoBeach.title}
          paragraph={traduction.ArromanchesAndJunoBeach.paragraph}
          italic={false}
          titleSize={40}
          desktop={[
            {
              file: "/dday/831c1.png",
              style: { width: "172.91%", height: "111.49%", left: "-36.46%" },
            },
            {
              file: "/dday/0fc96.png",
              style: { width: "100%", height: "100%", left: 0, top: 0, objectFit: "cover" },
            },
          ]}
          border="/dday/fe4c5.svg"
          mobileBorder="/dday/40c0b.svg"
          compact
        />

        <SplitSection
          title={traduction.BayeuxAndCiderCountry.title}
          paragraph={traduction.BayeuxAndCiderCountry.paragraph}
          italic={false}
          titleSize={40}
          desktop={{
            file: "/dday/ccda0.png",
            style: { width: "153.75%", height: "99.91%", left: "-4.78%" },
          }}
          border="/dday/fe4c5.svg"
          mobileBorder="/dday/40c0b.svg"
          reverse
          compact
        />

        <GlassSection
          title={traduction.PrivateOrGroupTours.title}
          paragraph={traduction.PrivateOrGroupTours.paragraph}
          desktop={{
            file: "/dday/caef2.png",
            style: { width: "112.24%", height: "153.05%", top: "-19.15%" },
          }}
          mobile={{
            file: "/dday/caef2.png",
            style: { width: "428.78%", left: "-139.15%" },
          }}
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
          border="/dday/03eb1.svg"
          mobileBorder="/dday/71d8c.svg"
          wave="/dday/865be.svg"
          mobileWave="/dday/0d553.svg"
        />

        <TourPricing slug="normandy-tours-from-paris" />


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
