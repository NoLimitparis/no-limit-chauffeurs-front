import AboutUs from "@/app/components/about/AboutUs";
import Fleet from "@/app/components/fleet/Fleet";
import Safety from "@/app/components/safety/Safety";
import About from "@/app/components/services-page/About";
import Hero from "@/app/components/services-page/Hero";
import SafetyService from "@/app/components/services-page/SafetyService";
import SubHero from "@/app/components/services-page/SubHero";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export default async function AirportTransferCityPage({ params }) {
  const t = await getTranslations("Services.Airport-transfer");
  const locale = await getLocale();

  const p = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?filters[slug][$eq]=${p.city}&locale=${locale}`,
  );

  const data = await res.json();

  const city = data.data[0];

  if (!city) {
    notFound();
  }

  const elements = {
    Hero: {
      title: t.rich("Hero.title_service_city", { cityName: city.nom_ville }),
    },

    subHero: {
      title: t.rich("Hero.title_paragraph_city", {
        cityName: city.nom_ville,
      }),

      paragraph: t.rich("Hero.paragraph_city", {
        cityName: city.nom_ville,
        br: () => <br />,
        strong: (chunks) => <strong>{chunks}</strong>,
      }),
    },

    About: {
      title: t("About.title"),
      paragraph: t.rich("About.paragraph_city", {
        br: () => <br />,
        strong: (chunks) => <strong>{chunks}</strong>,
        link: (chunks) => <Link href={"/"}>{chunks}</Link>,
        cityName: city.nom_ville,
        citySlogan: city.slogan_ville,
        cityAdjective: city.adjectif_ville,
        localEvent: city.evenement_local,
        cityAmbiance: city.ambiance_ville,
        iconicPlace: city.lieu_emblematique,
      }),
    },

    Safety: {
      title: t.rich("Safety.title_city", {
        cityName: city.nom_ville,
      }),

      paragraph: t.rich("Safety.paragraph_city", {
        cityName: city.nom_ville,
        cityAdjective: city.adjectif_ville,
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
        title={elements.Safety.title}
        paragraph={elements.Safety.paragraph}
      />
      <Fleet />
    </main>
  );
}
