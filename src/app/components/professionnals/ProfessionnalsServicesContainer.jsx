import styles from "@/app/styles/professionnals/professionnals-services-container.module.css";
import { getTranslations } from "next-intl/server";
import { montserrat400 as montserrat, notoSerifDisplay600 as noto } from "@/app/fonts";
import ProfessionnalServiceCard from "./ProfessionnalServiceCard";
import { getLocale } from "next-intl/server";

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
          background={"/professionnals/wedding-planners.webp"}
          title={tCards("title_wedding_planners")}
          paragraph={paragraphWedding}
          label={tCards("label_button")}
          textButton={tCards("button_text_wedding_planners")}
          link={`/professionals/wedding-planners`}
        />
        <ProfessionnalServiceCard
          background={"/professionnals/event-organizers.webp"}
          title={tCards("title_event_organizers")}
          paragraph={paragraphEvent}
          label={tCards("label_button")}
          textButton={tCards("button_text_event_organizers")}
          link={`/professionals/event-organizers`}
        />
        <ProfessionnalServiceCard
          background={"/professionnals/travel-agencies.webp"}
          title={tCards("title_travel_agencies")}
          paragraph={paragraphTravel}
          label={tCards("label_button")}
          textButton={tCards("button_text_travel_agencies")}
          link={`/professionals/travel-agencies`}
        />
        <ProfessionnalServiceCard
          background={"/professionnals/conciergeries.webp"}
          title={tCards("title_conciergeries")}
          paragraph={paragraphConciergeries}
          label={tCards("label_button")}
          textButton={tCards("button_text_conciergeries")}
          link={`/professionals/conciergeries`}
        />
      </div>
    </section>
  );
}
