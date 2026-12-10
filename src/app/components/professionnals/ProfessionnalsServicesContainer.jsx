import styles from "@/app/styles/professionnals/professionnals-services-container.module.css";
import { getTranslations } from "next-intl/server";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import ProfessionnalServiceCard from "./ProfessionnalServiceCard";
import { getLocale } from "next-intl/server";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

export default async function ProfessionnalsServicesContainer({
  variant,
  finalData,
}) {
  const t = await getTranslations("Home.Professionnals");
  const tCards = await getTranslations("Home.ProfessionnalsCards");
  const locale = await getLocale();

  let paragraphWedding;
  let paragraphEvent;
  let paragraphTravel;
  let paragraphConciergeries;
  let paragraphEmbassies;

  if (variant === "city") {
    paragraphWedding = tCards.rich("description_wedding_planners_city", {
      cityName: finalData.nom_ville,
    });
  } else {
    paragraphWedding = tCards("description_wedding_planners");
  }

  if (variant === "city") {
    paragraphEvent = tCards.rich("description_event_organizers_city", {
      cityName: finalData.nom_ville,
    });
  } else {
    paragraphEvent = tCards("description_event_organizers");
  }

  if (variant === "city") {
    paragraphTravel = tCards.rich("description_travel_agencies_city", {
      cityAdjective: finalData.adjectif_ville,
      country: finalData.country.nom_pays,
    });
  } else {
    paragraphTravel = tCards("description_travel_agencies");
  }

  if (variant === "city") {
    paragraphConciergeries = tCards.rich("description_conciergeries_city", {
      cityName: finalData.nom_ville,
    });
  } else {
    paragraphConciergeries = tCards("description_conciergeries");
  }

  if (variant === "city") {
    paragraphEmbassies = tCards("description_embassies_city", {
      cityName: finalData.nom_ville,
    });
  } else {
    paragraphEmbassies = tCards("description_embassies");
  }

  return (
    <section
      className={styles.professionalsServicesContainer}
      id="professionnals"
    >
      <div className={styles.title}>
        <h2 className={noto.className}>
          <i>{t("title")}</i>
        </h2>
        <span className={styles.separator}></span>
        <p className={montserrat.className}>{t("subtitle")}</p>
      </div>
      <div className={styles.professionalsServicesCardsContainer}>
        <ProfessionnalServiceCard
          background={"/professionnals/wedding-planners.jpg"}
          title={tCards("title_wedding_planners")}
          paragraph={paragraphWedding}
          label={tCards("label_button")}
          textButton={tCards("button_text_wedding_planners")}
          link={`/professionals/wedding-planners`}
        />
        <ProfessionnalServiceCard
          background={"/professionnals/event-organizers.jpg"}
          title={tCards("title_event_organizers")}
          paragraph={paragraphEvent}
          label={tCards("label_button")}
          textButton={tCards("button_text_event_organizers")}
          link={`/professionals/event-organizers`}
        />
        <ProfessionnalServiceCard
          background={"/professionnals/travel-agencies.jpg"}
          title={tCards("title_travel_agencies")}
          paragraph={paragraphTravel}
          label={tCards("label_button")}
          textButton={tCards("button_text_travel_agencies")}
          link={`/professionals/travel-agencies`}
        />
        <ProfessionnalServiceCard
          background={"/professionnals/conciergeries.jpg"}
          title={tCards("title_conciergeries")}
          paragraph={paragraphConciergeries}
          label={tCards("label_button")}
          textButton={tCards("button_text_conciergeries")}
          link={`/professionals/conciergeries`}
        />
        <ProfessionnalServiceCard
          background={"/professionnals/embassies-security-teams.jpg"}
          title={tCards("title_embassies")}
          paragraph={paragraphEmbassies}
          label={tCards("label_button")}
          textButton={tCards("button_text_embassies")}
          link={`/services/armored-vehicles`}
        />
      </div>
    </section>
  );
}
