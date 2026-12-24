import { alternatesFor } from "@/app/lib/i18n/alternates";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { professionalJsonLd } from "@/app/lib/structured-data/pages/professionals";
import AboutUsPro from "@/app/components/b2b-pages/about-us-pro/AboutUsPro";
import About from "@/app/components/b2b-pages/about/About";
import Complementary from "@/app/components/b2b-pages/complementary/Complementary";
import Hero from "@/app/components/b2b-pages/hero/Hero";
import SafetyPro from "@/app/components/b2b-pages/safety/SafetyPro";
import Services from "@/app/components/b2b-pages/services/Services";
import Fleet from "@/app/components/fleet/Fleet";
import { getTraduction } from "../../../lib/b2b/event-organizers/copywriting-event-organizers";
import { getLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Faq from "@/app/components/b2b-pages/faq/Faq";

export const revalidate = 3600;

export const generateMetadata = async () => {
  const locale = await getLocale();

  const t = await getTranslations("B2B.EventOrganizers");

  return {
    title: t("metadata.title"),
    description: t("metadata.description"),

    alternates: {
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/professionals/event-organizers`, locale),
    },
  };
};

export default async function Page() {
  const t = await getTranslations("B2B.EventOrganizers");
  const traduction = getTraduction(t);
  const jsonLd = await professionalJsonLd("event-organizers");

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <Hero
          background={"/pages-b2b/event-organizers/hero-bg-plaque.webp"}
          title={traduction.Hero.title}
          paragraph={traduction.Hero.paragraph}
          beforeCta={traduction.Hero.beforeCta}
          cta={traduction.Hero.cta}
        />

        <About
          background={"/pages-b2b/event-organizers/about-bg-plaque.webp"}
          mainTitle={traduction.About.title1}
          mainParagraph={traduction.About.paragraph1}
          title2={traduction.About.title2}
          paragraph2={traduction.About.paragraph2}
          title3={traduction.About.title3}
          paragraph3={traduction.About.paragraph3}
        />

        <Services
          title1={traduction.Services.title1}
          paragraph1={traduction.Services.paragraph1}
          title2={traduction.Services.title2}
          paragraph2={traduction.Services.paragraph2}
          titleHow={traduction.Services.titleHow}
          howTitle1={traduction.Services.howTitle1}
          howParagraph1={traduction.Services.howParagraph1}
          howTitle2={traduction.Services.howTitle2}
          howParagraph2={traduction.Services.howParagraph2}
          howTitle3={traduction.Services.howTitle3}
          howParagraph3={traduction.Services.howParagraph3}
        />

        <AboutUsPro
          title={traduction.AboutUs.title}
          paragraph={traduction.AboutUs.paragraph}
        />

        <SafetyPro
          title={traduction.Safety.title}
          paragraph={traduction.Safety.paragraph}
        />

        <Fleet />

        <Complementary
          title1={traduction.Complementary.title1}
          paragraph1={traduction.Complementary.paragraph1}
          image1={"/pages-b2b/event-organizers/icon-event.svg"}
          width1={330}
          height1={150}
          alt1={traduction.Complementary.alt1}
          title2={traduction.Complementary.title2}
          paragraph2={traduction.Complementary.paragraph2}
          image2={"/pages-b2b/event-organizers/icon-booking.svg"}
          width2={213}
          height2={150}
          alt2={traduction.Complementary.alt2}
          link={"/contact"}
          button={traduction.Complementary.cta}
        />
        <Faq
          title={traduction.Faq.title}
          question1={traduction.Faq.Question1.question}
          response1={traduction.Faq.Question1.response}
          question2={traduction.Faq.Question2.question}
          response2={traduction.Faq.Question2.response}
          question3={traduction.Faq.Question3.question}
          response3={traduction.Faq.Question3.response}
          question4={traduction.Faq.Question4.question}
          response4={traduction.Faq.Question4.response}
          question5={traduction.Faq.Question5.question}
          response5={traduction.Faq.Question5.response}
          question6={traduction.Faq.Question6.question}
          response6={traduction.Faq.Question6.response}
        />
      </main>
    </>
  );
}
