import AboutUs from "@/app/components/about/AboutUs";
import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import Hero from "@/app/components/services-page/Hero";
import SafetyService from "@/app/components/services-page/SafetyService";
import SubHero from "@/app/components/services-page/SubHero";
import { getTranslations } from "next-intl/server";

export default async function AirportTransferPage() {
  const t = await getTranslations("Services.Airport-transfer");

  const elements = {
    Hero: {
      title: t("Hero.title_service"),
    },

    subHero: {
      title: t("Hero.title_paragraph"),

      paragraph: t.rich("Hero.paragraph", {
        br: () => <br />,
        strong: (chunks) => <strong>{chunks}</strong>,
      }),
    },

    About: {
      title: t("About.title"),
      paragraph: t.rich("About.paragraph", {
        br: () => <br />,
        strong: (chunks) => <strong>{chunks}</strong>,
      }),
    },

    SafetyService: {
      title: t("Safety.title"),
      paragraph: t.rich("Safety.paragraph", {
        strong: (chunks) => <strong>{chunks}</strong>,
        br: () => <br />,
      }),
    },
  };

  return (
    <main>
      <Hero title={elements.Hero.title} />
      <SubHero
        title={elements.subHero.title}
        paragraph={elements.subHero.paragraph}
      />
      <About
        title={elements.About.title}
        paragraph={elements.About.paragraph}
      />
      <SafetyService
        title={elements.SafetyService.title}
        paragraph={elements.SafetyService.paragraph}
      />
      <Fleet />
    </main>
  );
}
